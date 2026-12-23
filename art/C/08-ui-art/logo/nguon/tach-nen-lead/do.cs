using System;using System.Drawing;using System.Drawing.Imaging;using System.Runtime.InteropServices;using System.Collections.Generic;using System.Linq;
public static class Px{
 public static byte[] Load(string f,out int w,out int h){using(var s=new Bitmap(f)){w=s.Width;h=s.Height;using(var b=new Bitmap(w,h,PixelFormat.Format32bppArgb)){using(var g=Graphics.FromImage(b)){g.CompositingMode=System.Drawing.Drawing2D.CompositingMode.SourceCopy;g.DrawImage(s,new Rectangle(0,0,w,h),0,0,w,h,GraphicsUnit.Pixel);}var d=b.LockBits(new Rectangle(0,0,w,h),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb);var a=new byte[w*h*4];Marshal.Copy(d.Scan0,a,0,a.Length);b.UnlockBits(d);return a;}}}
 public static void Save(string f,byte[] a,int w,int h){using(var b=new Bitmap(w,h,PixelFormat.Format32bppArgb)){var d=b.LockBits(new Rectangle(0,0,w,h),ImageLockMode.WriteOnly,PixelFormat.Format32bppArgb);Marshal.Copy(a,0,d.Scan0,a.Length);b.UnlockBits(d);b.Save(f,ImageFormat.Png);}}
}
