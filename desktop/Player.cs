using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Windows.Forms;

[assembly: AssemblyTitle("PromptDuet")]
[assembly: AssemblyProduct("PromptDuet")]
[assembly: AssemblyVersion("1.0.0.0")]

static class Player {
    static string Browser() {
        foreach (string app in new[]{@"Microsoft\Edge\Application\msedge.exe", @"Google\Chrome\Application\chrome.exe"}) {
            foreach (var folder in new[]{Environment.SpecialFolder.ProgramFilesX86,
                    Environment.SpecialFolder.ProgramFiles, Environment.SpecialFolder.LocalApplicationData}) {
                string root = Environment.GetFolderPath(folder);
                if (root.Length == 0) continue;
                string path = Path.Combine(root, app);
                if (File.Exists(path)) return path;
            }
        }
        return null;
    }

    [STAThread]
    static int Main(string[] args) {
        bool check = args.Length == 1 && args[0] == "--verify";
        try {
            string root = check ? Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "verification")
                : Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "PromptDuet");
            Directory.CreateDirectory(root);
            string page = Path.Combine(root, "Studio.html");
            string temp = Path.Combine(root, Guid.NewGuid().ToString("N") + ".tmp");
            using (var source = Assembly.GetExecutingAssembly().GetManifestResourceStream("Studio"))
            using (var output = new FileStream(temp, FileMode.CreateNew, FileAccess.Write))
                source.CopyTo(output);
            if (File.Exists(page)) File.Replace(temp, page, null);
            else File.Move(temp, page);
            if (check) return 0;

            string browser = Browser();
            if (browser == null) {
                Process.Start(new ProcessStartInfo(page) { UseShellExecute = true });
            } else {
                string profile = Path.Combine(root, Path.GetFileNameWithoutExtension(browser));
                string options = "--app=\"" + new Uri(page).AbsoluteUri + "\" --user-data-dir=\"" + profile +
                    "\" --no-first-run --no-default-browser-check --window-size=1260,920";
                Process.Start(new ProcessStartInfo(browser, options) { UseShellExecute = false });
            }
            return 0;
        } catch (Exception) {
            if (!check) MessageBox.Show("Could not start the studio. Open PromptDuet.html instead.\n无法启动工作室，请打开离线网页。", "PromptDuet");
            return 1;
        }
    }
}
