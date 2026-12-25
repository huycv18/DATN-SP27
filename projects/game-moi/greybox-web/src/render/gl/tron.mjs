// Trộn lớp đèn lên cảnh trong một lượt shader (GD-130, bản thử, chưa nối vào game).
// Cùng công thức với bước phu() của anh-sang.mjs: nhân bản đồ sáng rồi color-dodge bản đồ lóa, mỗi lớp đục `muc`.
const DINH = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;
// shortcut: phóng bản đồ bằng LINEAR, canvas 2D phóng 'high'. Lệch quá ngưỡng thì đổi sang bicubic.
const MANH = `#version 300 es
precision highp float;
uniform sampler2D canh, nhan, loa;
uniform float muc;
in vec2 uv;
out vec4 ra;
void main() {
  vec3 c = texture(canh, uv).rgb;
  c = mix(c, c * texture(nhan, uv).rgb, muc);
  vec3 s = min(vec3(1.0), c / max(vec3(1.0) - texture(loa, uv).rgb, vec3(0.0001)));
  ra = vec4(mix(c, s, muc), 1.0);
}`;

/** null khi máy không có WebGL2: khi đó giữ đường canvas 2D. nap(0 cảnh, 1 bản đồ sáng, 2 bản đồ lóa). */
export function createTron(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false });
  if (!gl) return null;
  const chuong = gl.createProgram();
  for (const [loai, ma] of [[gl.VERTEX_SHADER, DINH], [gl.FRAGMENT_SHADER, MANH]]) {
    const s = gl.createShader(loai);
    gl.shaderSource(s, ma);
    gl.compileShader(s);
    gl.attachShader(chuong, s);
  }
  gl.linkProgram(chuong);
  if (!gl.getProgramParameter(chuong, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(chuong));
  gl.useProgram(chuong);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  ['canh', 'nhan', 'loa'].forEach((ten, i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(chuong, ten), i);
  });
  const noiMuc = gl.getUniformLocation(chuong, 'muc');
  return {
    nap(i, anh) {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, anh);
    },
    ve(muc) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(noiMuc, muc);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

/** So hai ảnh RGBA cùng cỡ: phan là % điểm ảnh lệch không quá nguong ở mọi kênh, anh là ảnh lệch phóng 40 lần. */
export function soLech(a, b, nguong = 3) {
  const anh = new Uint8ClampedArray(a.length);
  let dat = 0;
  let toiDa = 0;
  for (let i = 0; i < a.length; i += 4) {
    let m = 0;
    for (let k = 0; k < 3; k++) {
      const d = Math.abs(a[i + k] - b[i + k]);
      anh[i + k] = d * 40;
      if (d > m) m = d;
    }
    anh[i + 3] = 255;
    if (m <= nguong) dat++;
    if (m > toiDa) toiDa = m;
  }
  return { phan: (100 * dat) / (a.length / 4), toiDa, anh };
}
