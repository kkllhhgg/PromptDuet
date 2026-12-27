using System;
using System.Drawing;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Windows.Forms;

// A local, non-activating layered window. Only fixed-size sprite data crosses
// the boundary between the browser and this player. No server or file watcher.
sealed class Roamer : Form {
    const int W = 176, H = 184, Bytes = W * H * 4, Frames = 12;
    readonly byte[][] frames = new byte[Frames][];
    readonly Timer clock = new Timer { Interval = 50 };
    readonly ContextMenuStrip menu = new ContextMenuStrip();
    int pace, direction = 1, ticks, happy, rest, distance;
    bool parked, dragging, moved;
    Point offset, pos;
    IntPtr dc, dib, previous, pixels;
    int displayed = -1;

    [StructLayout(LayoutKind.Sequential)]
    struct Header {
        public int size, width, height;
        public ushort planes, bpp;
        public int compression, bytes, dx, dy, used, important;
    }
    [StructLayout(LayoutKind.Sequential, Pack=1)]
    struct Blend { public byte op, flags, alpha, format; }
    [DllImport("gdi32.dll")] static extern IntPtr CreateCompatibleDC(IntPtr source);
    [DllImport("gdi32.dll")] static extern bool DeleteDC(IntPtr device);
    [DllImport("gdi32.dll")] static extern IntPtr CreateDIBSection(IntPtr dc, ref Header info,
        uint usage, out IntPtr bits, IntPtr section, uint offset);
    [DllImport("gdi32.dll")] static extern IntPtr SelectObject(IntPtr dc, IntPtr bitmap);
    [DllImport("gdi32.dll")] static extern bool DeleteObject(IntPtr bitmap);
    [DllImport("user32.dll")] static extern bool UpdateLayeredWindow(IntPtr window, IntPtr dest,
        ref Point position, ref Size size, IntPtr source, ref Point origin, int color,
        ref Blend blend, int flags);

    protected override CreateParams CreateParams {
        get {
            var cp = base.CreateParams;
            cp.ExStyle |= 0x80000 | 0x80 | 0x08000000; // layered, tool window, no activate
            return cp;
        }
    }
    protected override bool ShowWithoutActivation { get { return true; } }

    void ReadFrames(string file) {
        using (var s = File.OpenRead(file))
        using (var reader = new BinaryReader(s)) {
            if (s.Length != 9 + Frames * Bytes ||
                Encoding.ASCII.GetString(reader.ReadBytes(8)) != "PDWALK01")
                throw new InvalidDataException();
            pace = reader.ReadByte();
            if (pace > 3) throw new InvalidDataException();
            parked = pace == 3;
            for (int f=0; f<Frames; f++) {
                var data = reader.ReadBytes(Bytes);
                bool visible = false;
                for (int k=0; k<Bytes; k+=4) {
                    int a = data[k+3], red = data[k];
                    if (a != 0) visible = true;
                    data[k] = (byte)(data[k+2]*a/255);
                    data[k+1] = (byte)(data[k+1]*a/255);
                    data[k+2] = (byte)(red*a/255);
                }
                if (!visible) throw new InvalidDataException();
                frames[f] = data;
            }
        }
    }
    public Roamer(string file) {
        ReadFrames(file);
        Text = "PromptDuet";
        FormBorderStyle = FormBorderStyle.None;
        ShowInTaskbar = false;
        TopMost = true;
        StartPosition = FormStartPosition.Manual;
        Size = new Size(W,H);
        Rectangle screen = Screen.FromPoint(Cursor.Position).WorkingArea;
        Location = pos = new Point(screen.Left + (screen.Width-W)/2, screen.Bottom-H);
        var pause = menu.Items.Add("Pause / 暂停行走");
        Action update = () => pause.Text = parked ? "Walk / 继续走" : "Pause / 暂停行走";
        update();
        pause.Click += (s,e) => { parked = !parked; rest=0; update(); };
        menu.Items.Add("Play / 逗一逗",null,(s,e)=>happy=18);
        menu.Items.Add("Exit / 退出",null,(s,e)=>Close());
        ContextMenuStrip = menu;
        MouseDown += (s,e) => {
            if(e.Button != MouseButtons.Left) return;
            dragging = true;
            moved = false;
            offset = e.Location;
            Capture = true;
        };
        MouseMove += (s,e) => {
            if (!dragging) return;
            Point mouse = Cursor.Position;
            var next = new Point(mouse.X-offset.X,mouse.Y-offset.Y);
            if(!moved && Math.Abs(next.X-pos.X)+Math.Abs(next.Y-pos.Y)<4) return;
            moved = true;
            pos = Fit(next,Screen.FromPoint(mouse).WorkingArea);
            Display(8);
        };
        MouseUp += (s,e) => {
            if (!dragging) return;
            dragging = false;
            Capture = false;
            if (!moved) happy=18;
        };
        MouseCaptureChanged += (s,e) => { if(!Capture) dragging=false; };
        clock.Tick += (s,e) => Step();
    }
    static Point Fit(Point p, Rectangle bounds) {
        return new Point(Math.Max(bounds.Left, Math.Min(bounds.Right-W,p.X)),
                         Math.Max(bounds.Top, Math.Min(bounds.Bottom-H,p.Y)));
    }
    void Step() {
        if (dragging || menu.Visible) return;
        ticks++;
        Rectangle bounds = Screen.FromPoint(new Point(pos.X+W/2,pos.Y+H/2)).WorkingArea;
        pos = Fit(pos,bounds);
        if (happy>0) { Display(10+((--happy/3)%2)); return; }
        if (parked || rest>0) {
            if(rest>0) rest--;
            Display(ticks%79<3?9:8);
            return;
        }
        int speed = pace==1?6:pace==2?1:3;
        pos.X += direction*speed;
        distance += speed;
        var inside = Fit(pos,bounds);
        if(inside.X!=pos.X) { direction=-direction; rest=35; }
        else if (ticks%173==0) rest=50;
        pos=inside;
        Display((distance/6)%8);
    }
    protected override void OnLoad(EventArgs e) {
        base.OnLoad(e);
        Display(8);
        clock.Start();
    }
    void Display(int frame) {
        if(dc == IntPtr.Zero) {
            dc = CreateCompatibleDC(IntPtr.Zero);
            var info = new Header { size=40, width=W, height=-H, planes=1, bpp=32 };
            dib = CreateDIBSection(dc,ref info,0,out pixels,IntPtr.Zero,0);
            if(dc==IntPtr.Zero || dib==IntPtr.Zero || pixels==IntPtr.Zero)
                throw new InvalidOperationException();
            previous = SelectObject(dc,dib);
        }
        if (displayed != frame) {
            Marshal.Copy(frames[frame],0,pixels,Bytes);
            displayed = frame;
        }
        var size = new Size(W,H);
        var origin = Point.Empty;
        var blend = new Blend { alpha=255, format=1 };
        if(!UpdateLayeredWindow(Handle,IntPtr.Zero,ref pos,ref size,dc,ref origin,0,ref blend,2))
            throw new InvalidOperationException();
    }
    protected override void Dispose(bool disposing) {
        if(disposing) { clock.Dispose(); menu.Dispose(); }
        if(dc!=IntPtr.Zero) {
            if(previous!=IntPtr.Zero) SelectObject(dc,previous);
            if(dib!=IntPtr.Zero) DeleteObject(dib);
            DeleteDC(dc);
            dc=IntPtr.Zero;
        }
        base.Dispose(disposing);
    }
    // Exercise the actual alpha blitter and both boundaries on a hidden form.
    public static void Verify(string file) {
        using (var pet = new Roamer(file)) pet.CheckFrames();
    }
    void CheckFrames() {
        for(int i=0;i<Frames;i++) Display(i);
        var r=Screen.FromPoint(new Point(pos.X+W/2,pos.Y+H/2)).WorkingArea;
        parked=false;
        pos.X=r.Right-W;
        Step();
        if(direction!=-1 || pos.X>r.Right-W) throw new InvalidDataException();
        rest=0;
        pos.X=r.Left;
        Step();
        if(direction!=1 || pos.X<r.Left) throw new InvalidDataException();
    }
}
