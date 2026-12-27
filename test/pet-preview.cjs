// Render both guides and a ready-to-try Windows skin. Uses synthetic activity only.
const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
const fs = require('node:fs')
const assert = require('node:assert/strict')
require('../build.cjs')
async function run() {
  fs.mkdirSync('artifacts',{recursive:true})
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
  try {
    for (const locale of ['zh-CN','en-US']) {
      const cn = locale==='zh-CN'
      const p=await browser.newPage({offline:true, locale, viewport:{width:1300,height:960},reducedMotion:'reduce'})
      const errors=[]
      p.on('pageerror',e=>errors.push(e.message))
      await p.goto(pathToFileURL('dist/PromptDuet.html').href+'#buddy')
      await p.click('#petPat')
      await p.click('#petBall')
      await p.click('#petSnacks button:first-child')
      await p.click('[data-panel=petCloset]')
      await p.selectOption('#pet-kind',cn?'fox':'rabbit')
      await p.selectOption('#pet-hat',cn?'sprout':'beret')
      await p.selectOption('#pet-coat','mint')
      if (!cn) await p.selectOption('#pet-scene','peach')
      if(cn) await p.click('[data-panel=petCare]')
      await p.evaluate(()=>document.activeElement.blur())
      await p.locator('#buddyRoom').screenshot({path:cn?'artifacts/pet-cn.png':'artifacts/pet-en.png'})
      if (cn) {
        const [skin]=await Promise.all([p.waitForEvent('download'),p.click('#petRoam')])
        await skin.saveAs('artifacts/NeonFox.pet')
      }
      await p.click('#buddyMemory summary')
      await p.check('#rememberBuddy')
      // Move the clock forward only inside this isolated page.
      await p.evaluate(()=>{
        const day=Bond.day()
        const d=new Date()
        d.setDate(d.getDate()+1)
        const original=Bond.day
        Bond.day=date=>date?original(date):original(d)
        if(Bond.day()<=day) throw Error('date')
        document.dispatchEvent(new Event('visibilitychange'))
      })
      assert.match(await p.textContent('#petPat'),/\+3/)
      await p.click('[data-panel=petCare]')
      await p.click('#petPat')
      assert.match(await p.textContent('#buddyRank'),/Lv.4/)
      await p.reload()
      await p.click('[data-panel=petArt]')
      assert.ok(await p.isVisible('#artBoard'))
      await p.click('[data-panel=petCloset]')
      for(const id of ['owl','finch','bear','cat','jelly','fox','egg','rabbit']) {
        await p.selectOption('#pet-kind',id)
        assert.ok(await p.textContent('#buddyName'))
      }
      await p.setViewportSize({width:320,height:670})
      const overflow=await p.$eval('#buddyRoom',r=>r.scrollWidth-r.clientWidth)
      assert.equal(overflow,0)
      assert.deepEqual(errors,[])
      await p.close()
    }
    console.log('PASS eight performers, opt-in reload, midnight, Lv.4, bilingual layouts and sample skin')
  } finally { await browser.close() }
}
run().catch(e=>{ console.error(e);process.exitCode=1 })
