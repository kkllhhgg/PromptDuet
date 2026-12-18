// Store only the selected handle. Never read it until the resume click.
function savedLog(operation, handle) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('PromptDuet.sources', 1)
    open.onupgradeneeded = () => open.result.createObjectStore('sources')
    open.onerror = () => reject(open.error)
    open.onsuccess = () => {
      const db = open.result
      try {
        const tx = db.transaction('sources', operation === 'read' ? 'readonly' : 'readwrite')
        const table = tx.objectStore('sources')
        const req =
          operation === 'read'
            ? table.get('log')
            : operation === 'save'
              ? table.put(handle, 'log')
              : table.delete('log')
        tx.oncomplete = () => resolve(req.result)
        tx.onabort = () => reject(tx.error)
      } catch (error) {
        reject(error)
      } finally {
        db.close()
      }
    }
  })
}
