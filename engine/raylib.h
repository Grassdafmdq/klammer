// raylib für Klammer: ein Teil der echten raylib-Schnittstelle (raylib.com), gezeichnet im Browser.
#pragma once
#include <cmath>
#include <cstdio>
#include <cstdarg>
#include <cstdint>
#include <cstdlib>
#define RAYLIB_VERSION "5.5"
#ifndef PI
#define PI 3.14159265358979323846f
#endif
#define DEG2RAD (PI/180.0f)
#define RAD2DEG (180.0f/PI)
struct Vector2 { float x, y; };
struct Vector3 { float x, y, z; };
struct Vector4 { float x, y, z, w; };
struct Color { unsigned char r, g, b, a; };
struct Rectangle { float x, y, width, height; };
struct BoundingBox { Vector3 min, max; };
struct Ray { Vector3 position, direction; };
struct RayCollision { bool hit; float distance; Vector3 point, normal; };
struct Camera2D { Vector2 offset, target; float rotation, zoom; };
struct Camera3D { Vector3 position, target, up; float fovy; int projection; };
typedef Camera3D Camera;
struct Image { void* data; int width, height, mipmaps, format; };
struct Texture2D { unsigned int id; int width, height, mipmaps, format; };
typedef Texture2D Texture;
#define KL(n) __attribute__((import_module("kl"), import_name(#n)))
extern "C" {
KL(win) void kl_win(int, int, const char*); KL(should) int kl_should(); KL(quit) void kl_quit(); KL(begin) void kl_begin(); KL(end) void kl_end(); KL(fps) void kl_fps(int); KL(dt) float kl_dt(); KL(time) double kl_time();
KL(clear) void kl_clear(uint32_t); KL(rect) void kl_rect(float, float, float, float, uint32_t, float, float); KL(grad) void kl_grad(float, float, float, float, uint32_t, uint32_t, int); KL(ell) void kl_ell(float, float, float, float, uint32_t, float); KL(line) void kl_line(float, float, float, float, uint32_t, float); KL(rot) void kl_rot(float, float, float, float, float, float, float, uint32_t); KL(poly) void kl_poly(const float*, int, uint32_t, float);
KL(text) void kl_text(const char*, float, float, float, uint32_t); KL(measure) int kl_measure(const char*, float); KL(key) int kl_key(int, int); KL(anykey) int kl_anykey(); KL(mouse) float kl_mouse(int); KL(mbtn) int kl_mbtn(int, int); KL(lock) void kl_lock(int); KL(rand) int kl_rand(int, int); KL(seed) void kl_seed(int);
KL(cam3) void kl_cam3(float, float, float, float, float, float, float, float, float, float, int); KL(end3) void kl_end3(); KL(cam2) void kl_cam2(float, float, float, float, float, float); KL(end2) void kl_end2(); KL(env) void kl_env(int, float, float, float);
KL(obj) void kl_obj(int, float, float, float, float, float, float, float, float, float, float, uint32_t, int, int); KL(line3) void kl_line3(float, float, float, float, float, float, uint32_t); KL(grid) void kl_grid(int, float); KL(pix) void kl_pix(int, const void*, int, int); KL(img) void kl_img(int, float, float, float, float, float, float, float, float, float, uint32_t); KL(beep) void kl_beep(float, float);
}
inline uint32_t kl_c(Color c) { return c.r | (c.g << 8) | (c.b << 16) | ((uint32_t)c.a << 24); }
#define KLC(n, r, g, b) inline constexpr Color n{r, g, b, 255};
KLC(LIGHTGRAY,200,200,200) KLC(GRAY,130,130,130) KLC(DARKGRAY,80,80,80) KLC(YELLOW,253,249,0) KLC(GOLD,255,203,0) KLC(ORANGE,255,161,0) KLC(PINK,255,109,194) KLC(RED,230,41,55) KLC(MAROON,190,33,55) KLC(GREEN,0,228,48) KLC(LIME,0,158,47) KLC(DARKGREEN,0,117,44) KLC(SKYBLUE,102,191,255) KLC(BLUE,0,121,241) KLC(DARKBLUE,0,82,172) KLC(PURPLE,200,122,255) KLC(VIOLET,135,60,190) KLC(DARKPURPLE,112,31,126) KLC(BEIGE,211,176,131) KLC(BROWN,127,106,79) KLC(DARKBROWN,76,63,47) KLC(WHITE,255,255,255) KLC(BLACK,0,0,0) KLC(MAGENTA,255,0,255) KLC(RAYWHITE,245,245,245)
inline constexpr Color BLANK{0, 0, 0, 0};
enum KeyboardKey { KEY_NULL = 0, KEY_SPACE = 32, KEY_ZERO = 48, KEY_ONE, KEY_TWO, KEY_THREE, KEY_FOUR, KEY_FIVE, KEY_SIX, KEY_SEVEN, KEY_EIGHT, KEY_NINE, KEY_A = 65, KEY_B, KEY_C, KEY_D, KEY_E, KEY_F, KEY_G, KEY_H, KEY_I, KEY_J, KEY_K, KEY_L, KEY_M, KEY_N, KEY_O, KEY_P, KEY_Q, KEY_R, KEY_S, KEY_T, KEY_U, KEY_V, KEY_W, KEY_X, KEY_Y, KEY_Z, KEY_ESCAPE = 256, KEY_ENTER, KEY_TAB, KEY_BACKSPACE, KEY_RIGHT = 262, KEY_LEFT, KEY_DOWN, KEY_UP, KEY_LEFT_SHIFT = 340, KEY_LEFT_CONTROL, KEY_LEFT_ALT };
enum MouseButton { MOUSE_BUTTON_LEFT = 0, MOUSE_BUTTON_RIGHT = 1, MOUSE_LEFT_BUTTON = 0, MOUSE_RIGHT_BUTTON = 1 };
enum CameraProjection { CAMERA_PERSPECTIVE = 0, CAMERA_ORTHOGRAPHIC };
enum CameraMode { CAMERA_CUSTOM = 0, CAMERA_FREE, CAMERA_ORBITAL, CAMERA_FIRST_PERSON, CAMERA_THIRD_PERSON };
enum ConfigFlags { FLAG_MSAA_4X_HINT = 0x20, FLAG_VSYNC_HINT = 0x40, FLAG_WINDOW_RESIZABLE = 4 };
enum PixelFormat { PIXELFORMAT_UNCOMPRESSED_R8G8B8A8 = 7 };
inline int kl_w = 800, kl_h = 450; inline double kl_fpsv = 60;
// Fenster und Zeit
inline void SetConfigFlags(unsigned) {}
inline void InitWindow(int w, int h, const char* t) { kl_w = w; kl_h = h; kl_win(w, h, t); }
inline void CloseWindow() {}
inline bool WindowShouldClose() { return kl_should(); }
inline void SetTargetFPS(int f) { kl_fps(f); }
inline int GetScreenWidth() { return kl_w; }
inline int GetScreenHeight() { return kl_h; }
inline float GetFrameTime() { return kl_dt(); }
inline double GetTime() { return kl_time(); }
inline int GetFPS() { kl_fpsv = kl_fpsv * .95 + .05 / (kl_dt() > 0 ? kl_dt() : 1); return (int)(kl_fpsv + .5); }
inline void BeginDrawing() { kl_begin(); }
inline void EndDrawing() { kl_end(); }
inline void ClearBackground(Color c) { kl_clear(kl_c(c)); }
inline int GetRandomValue(int a, int b) { return kl_rand(a, b); }
inline void SetRandomSeed(unsigned s) { kl_seed(s); }
// Eingabe
inline bool IsKeyDown(int k) { return kl_key(k, 0); }
inline bool IsKeyUp(int k) { return !kl_key(k, 0); }
inline bool IsKeyPressed(int k) { return kl_key(k, 1); }
inline bool IsKeyReleased(int k) { return kl_key(k, 2); }
inline int GetKeyPressed() { return kl_anykey(); }
inline Vector2 GetMousePosition() { return {kl_mouse(0), kl_mouse(1)}; }
inline int GetMouseX() { return kl_mouse(0); }
inline int GetMouseY() { return kl_mouse(1); }
inline Vector2 GetMouseDelta() { return {kl_mouse(2), kl_mouse(3)}; }
inline float GetMouseWheelMove() { return kl_mouse(4); }
inline bool IsMouseButtonDown(int b) { return kl_mbtn(b, 0); }
inline bool IsMouseButtonPressed(int b) { return kl_mbtn(b, 1); }
inline void DisableCursor() { kl_lock(1); }
inline void EnableCursor() { kl_lock(0); }
inline void HideCursor() {}
inline void ShowCursor() {}
// Formen
inline void DrawRectangle(int x, int y, int w, int h, Color c) { kl_rect(x, y, w, h, kl_c(c), 0, 0); }
inline void DrawRectangleRec(Rectangle r, Color c) { kl_rect(r.x, r.y, r.width, r.height, kl_c(c), 0, 0); }
inline void DrawRectangleV(Vector2 p, Vector2 s, Color c) { kl_rect(p.x, p.y, s.x, s.y, kl_c(c), 0, 0); }
inline void DrawRectanglePro(Rectangle r, Vector2 o, float rot, Color c) { kl_rot(r.x, r.y, r.width, r.height, o.x, o.y, rot, kl_c(c)); }
inline void DrawRectangleLines(int x, int y, int w, int h, Color c) { kl_rect(x, y, w, h, kl_c(c), 1, 0); }
inline void DrawRectangleLinesEx(Rectangle r, float t, Color c) { kl_rect(r.x, r.y, r.width, r.height, kl_c(c), t, 0); }
inline void DrawRectangleRounded(Rectangle r, float round, int, Color c) { kl_rect(r.x, r.y, r.width, r.height, kl_c(c), 0, round * (r.width < r.height ? r.width : r.height) / 2); }
inline void DrawRectangleGradientV(int x, int y, int w, int h, Color a, Color b) { kl_grad(x, y, w, h, kl_c(a), kl_c(b), 1); }
inline void DrawRectangleGradientH(int x, int y, int w, int h, Color a, Color b) { kl_grad(x, y, w, h, kl_c(a), kl_c(b), 0); }
inline void DrawCircle(int x, int y, float r, Color c) { kl_ell(x, y, r, r, kl_c(c), 0); }
inline void DrawCircleV(Vector2 p, float r, Color c) { kl_ell(p.x, p.y, r, r, kl_c(c), 0); }
inline void DrawCircleLines(int x, int y, float r, Color c) { kl_ell(x, y, r, r, kl_c(c), 1); }
inline void DrawEllipse(int x, int y, float a, float b, Color c) { kl_ell(x, y, a, b, kl_c(c), 0); }
inline void DrawPixel(int x, int y, Color c) { kl_rect(x, y, 1, 1, kl_c(c), 0, 0); }
inline void DrawPixelV(Vector2 p, Color c) { kl_rect(p.x, p.y, 1, 1, kl_c(c), 0, 0); }
inline void DrawLine(int a, int b, int c, int d, Color k) { kl_line(a, b, c, d, kl_c(k), 1); }
inline void DrawLineV(Vector2 a, Vector2 b, Color k) { kl_line(a.x, a.y, b.x, b.y, kl_c(k), 1); }
inline void DrawLineEx(Vector2 a, Vector2 b, float t, Color k) { kl_line(a.x, a.y, b.x, b.y, kl_c(k), t); }
inline void DrawTriangle(Vector2 a, Vector2 b, Vector2 c, Color k) { float p[]{a.x, a.y, b.x, b.y, c.x, c.y}; kl_poly(p, 3, kl_c(k), 0); }
inline void DrawTriangleLines(Vector2 a, Vector2 b, Vector2 c, Color k) { float p[]{a.x, a.y, b.x, b.y, c.x, c.y}; kl_poly(p, 3, kl_c(k), 1); }
inline void DrawPoly(Vector2 m, int n, float r, float rot, Color k) { float p[64]; if (n > 32) n = 32; for (int i = 0; i < n; i++) { float a = rot * DEG2RAD + i * 2 * PI / n; p[i * 2] = m.x + cosf(a) * r; p[i * 2 + 1] = m.y + sinf(a) * r; } kl_poly(p, n, kl_c(k), 0); }
// Text
inline void DrawText(const char* t, int x, int y, int s, Color c) { kl_text(t, x, y, s, kl_c(c)); }
inline int MeasureText(const char* t, int s) { return kl_measure(t, s); }
inline const char* TextFormat(const char* f, ...) { static char b[8][512]; static int i = 0; i = (i + 1) % 8; va_list a; va_start(a, f); vsnprintf(b[i], 512, f, a); va_end(a); return b[i]; }
inline void DrawFPS(int x, int y) { DrawText(TextFormat("%i FPS", GetFPS()), x, y, 20, LIME); }
// Farben
inline Color Fade(Color c, float a) { c.a = (unsigned char)(255 * (a < 0 ? 0 : a > 1 ? 1 : a)); return c; }
inline Color ColorAlpha(Color c, float a) { return Fade(c, a); }
inline Color ColorFromHSV(float h, float s, float v) { auto f = [&](float n) { float k = fmodf(n + h / 60.0f, 6); float t = 4.0f - k; k = t < k ? t : k; k = k < 1 ? k : 1; k = k > 0 ? k : 0; return (unsigned char)((v - v * s * k) * 255.0f); }; return {f(5), f(3), f(1), 255}; }
inline Color ColorBrightness(Color c, float f) { auto g = [&](unsigned char v) { return (unsigned char)(f < 0 ? v * (1 + f) : v + (255 - v) * f); }; return {g(c.r), g(c.g), g(c.b), c.a}; }
// Bilder aus Pixeln
inline Image GenImageColor(int w, int h, Color c) { Color* d = (Color*)malloc(w * h * 4); for (int i = 0; i < w * h; i++) d[i] = c; return {d, w, h, 1, 7}; }
inline void ImageDrawPixel(Image* i, int x, int y, Color c) { if (x >= 0 && y >= 0 && x < i->width && y < i->height) ((Color*)i->data)[y * i->width + x] = c; }
inline Color GetImageColor(Image i, int x, int y) { return ((Color*)i.data)[y * i.width + x]; }
inline void UnloadImage(Image i) { free(i.data); }
inline Texture2D LoadTextureFromImage(Image i) { static int n = 0; n++; kl_pix(n, i.data, i.width, i.height); return {(unsigned)n, i.width, i.height, 1, 7}; }
inline void UpdateTexture(Texture2D t, const void* p) { kl_pix(t.id, p, t.width, t.height); }
inline void UnloadTexture(Texture2D) {}
inline void DrawTexturePro(Texture2D t, Rectangle s, Rectangle d, Vector2 o, float rot, Color c) { kl_img(t.id, s.x, s.y, s.width, s.height, d.x - o.x, d.y - o.y, d.width, d.height, rot, kl_c(c)); }
inline void DrawTextureEx(Texture2D t, Vector2 p, float rot, float sc, Color c) { kl_img(t.id, 0, 0, t.width, t.height, p.x, p.y, t.width * sc, t.height * sc, rot, kl_c(c)); }
inline void DrawTexture(Texture2D t, int x, int y, Color c) { DrawTextureEx(t, {(float)x, (float)y}, 0, 1, c); }
// Vektoren (raymath)
inline float Clamp(float v, float a, float b) { return v < a ? a : v > b ? b : v; }
inline float Lerp(float a, float b, float t) { return a + (b - a) * t; }
inline Vector2 Vector2Add(Vector2 a, Vector2 b) { return {a.x + b.x, a.y + b.y}; }
inline Vector2 Vector2Subtract(Vector2 a, Vector2 b) { return {a.x - b.x, a.y - b.y}; }
inline Vector2 Vector2Scale(Vector2 a, float s) { return {a.x * s, a.y * s}; }
inline float Vector2Length(Vector2 a) { return sqrtf(a.x * a.x + a.y * a.y); }
inline float Vector2Distance(Vector2 a, Vector2 b) { return Vector2Length(Vector2Subtract(a, b)); }
inline Vector2 Vector2Normalize(Vector2 a) { float l = Vector2Length(a); return l > 0 ? Vector2Scale(a, 1 / l) : a; }
inline Vector3 Vector3Zero() { return {0, 0, 0}; }
inline Vector3 Vector3Add(Vector3 a, Vector3 b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
inline Vector3 Vector3Subtract(Vector3 a, Vector3 b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
inline Vector3 Vector3Scale(Vector3 a, float s) { return {a.x * s, a.y * s, a.z * s}; }
inline float Vector3DotProduct(Vector3 a, Vector3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
inline Vector3 Vector3CrossProduct(Vector3 a, Vector3 b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
inline float Vector3Length(Vector3 a) { return sqrtf(Vector3DotProduct(a, a)); }
inline float Vector3Distance(Vector3 a, Vector3 b) { return Vector3Length(Vector3Subtract(a, b)); }
inline Vector3 Vector3Normalize(Vector3 a) { float l = Vector3Length(a); return l > 0 ? Vector3Scale(a, 1 / l) : a; }
inline Vector3 Vector3Lerp(Vector3 a, Vector3 b, float t) { return {Lerp(a.x, b.x, t), Lerp(a.y, b.y, t), Lerp(a.z, b.z, t)}; }
// Kollision
inline bool CheckCollisionRecs(Rectangle a, Rectangle b) { return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y; }
inline bool CheckCollisionCircles(Vector2 a, float r, Vector2 b, float s) { return Vector2Distance(a, b) <= r + s; }
inline bool CheckCollisionCircleRec(Vector2 c, float r, Rectangle q) { float dx = c.x - Clamp(c.x, q.x, q.x + q.width), dy = c.y - Clamp(c.y, q.y, q.y + q.height); return dx * dx + dy * dy <= r * r; }
inline bool CheckCollisionPointRec(Vector2 p, Rectangle r) { return p.x >= r.x && p.x < r.x + r.width && p.y >= r.y && p.y < r.y + r.height; }
inline bool CheckCollisionPointCircle(Vector2 p, Vector2 c, float r) { return Vector2Distance(p, c) <= r; }
inline bool CheckCollisionSpheres(Vector3 a, float r, Vector3 b, float s) { return Vector3Distance(a, b) <= r + s; }
inline bool CheckCollisionBoxes(BoundingBox a, BoundingBox b) { return a.max.x >= b.min.x && a.min.x <= b.max.x && a.max.y >= b.min.y && a.min.y <= b.max.y && a.max.z >= b.min.z && a.min.z <= b.max.z; }
inline bool CheckCollisionBoxSphere(BoundingBox b, Vector3 c, float r) { Vector3 p{Clamp(c.x, b.min.x, b.max.x), Clamp(c.y, b.min.y, b.max.y), Clamp(c.z, b.min.z, b.max.z)}; return Vector3Distance(p, c) <= r; }
inline RayCollision GetRayCollisionBox(Ray r, BoundingBox b) { float t0 = 0, t1 = 1e9f; float o[]{r.position.x, r.position.y, r.position.z}, d[]{r.direction.x, r.direction.y, r.direction.z}, lo[]{b.min.x, b.min.y, b.min.z}, hi[]{b.max.x, b.max.y, b.max.z}; for (int i = 0; i < 3; i++) { float inv = 1 / (d[i] == 0 ? 1e-9f : d[i]), a = (lo[i] - o[i]) * inv, c = (hi[i] - o[i]) * inv; if (a > c) { float q = a; a = c; c = q; } if (a > t0) t0 = a; if (c < t1) t1 = c; if (t0 > t1) return {false, 0, {}, {}}; } return {true, t0, Vector3Add(r.position, Vector3Scale(r.direction, t0)), {0, 1, 0}}; }
inline RayCollision GetRayCollisionSphere(Ray r, Vector3 c, float rad) { Vector3 q = Vector3Subtract(c, r.position); float v = Vector3DotProduct(q, r.direction), d = rad * rad - (Vector3DotProduct(q, q) - v * v); if (d < 0 || v < 0) return {false, 0, {}, {}}; float t = v - sqrtf(d); Vector3 p = Vector3Add(r.position, Vector3Scale(r.direction, t)); return {true, t, p, Vector3Normalize(Vector3Subtract(p, c))}; }
// Kameras
inline void BeginMode2D(Camera2D c) { kl_cam2(c.offset.x, c.offset.y, c.target.x, c.target.y, c.rotation, c.zoom); }
inline void EndMode2D() { kl_end2(); }
inline void BeginMode3D(Camera3D c) { kl_cam3(c.position.x, c.position.y, c.position.z, c.target.x, c.target.y, c.target.z, c.up.x, c.up.y, c.up.z, c.fovy, c.projection); }
inline void EndMode3D() { kl_end3(); }
inline void UpdateCamera(Camera3D* c, int mode) {
  Vector3 f = Vector3Subtract(c->target, c->position); float len = Vector3Length(f), yaw = atan2f(f.x, f.z), pitch = asinf(Clamp(f.y / len, -1, 1)), dt = kl_dt();
  if (mode == CAMERA_ORBITAL) { float a = .5f * dt, s = sinf(a), k = cosf(a); Vector3 d = Vector3Subtract(c->position, c->target); c->position = Vector3Add(c->target, {d.x * k + d.z * s, d.y, -d.x * s + d.z * k}); return; }
  yaw -= kl_mouse(2) * .003f; pitch = Clamp(pitch - kl_mouse(3) * .003f, -1.4f, 1.4f); Vector3 dir{sinf(yaw) * cosf(pitch), sinf(pitch), cosf(yaw) * cosf(pitch)}, fw{sinf(yaw), 0, cosf(yaw)}, rt{-cosf(yaw), 0, sinf(yaw)}, m{0, 0, 0};
  float v = 5.4f * dt; if (kl_key(KEY_W, 0)) m = Vector3Add(m, fw); if (kl_key(KEY_S, 0)) m = Vector3Subtract(m, fw); if (kl_key(KEY_D, 0)) m = Vector3Add(m, rt); if (kl_key(KEY_A, 0)) m = Vector3Subtract(m, rt); if (mode == CAMERA_FREE) { if (kl_key(KEY_SPACE, 0)) m.y += 1; if (kl_key(KEY_LEFT_CONTROL, 0)) m.y -= 1; }
  m = Vector3Scale(m, v); c->position = Vector3Add(c->position, m); if (mode == CAMERA_THIRD_PERSON) { c->target = Vector3Add(c->target, m); c->position = Vector3Subtract(c->target, Vector3Scale(dir, len)); } else c->target = Vector3Add(c->position, Vector3Scale(dir, len));
}
// 3D-Formen
inline void kl_o(int s, Vector3 p, Vector3 z, Color c, int w = 0, Vector3 ax = {0, 1, 0}, float ang = 0) { kl_obj(s, p.x, p.y, p.z, ax.x, ax.y, ax.z, ang, z.x, z.y, z.z, kl_c(c), 0, w); }
inline void DrawCube(Vector3 p, float w, float h, float l, Color c) { kl_o(0, p, {w, h, l}, c); }
inline void DrawCubeV(Vector3 p, Vector3 s, Color c) { kl_o(0, p, s, c); }
inline void DrawCubeWires(Vector3 p, float w, float h, float l, Color c) { kl_o(0, p, {w, h, l}, c, 1); }
inline void DrawCubeWiresV(Vector3 p, Vector3 s, Color c) { kl_o(0, p, s, c, 1); }
inline void DrawSphere(Vector3 p, float r, Color c) { kl_o(1, p, {r * 2, r * 2, r * 2}, c); }
inline void DrawSphereWires(Vector3 p, float r, int, int, Color c) { kl_o(1, p, {r * 2, r * 2, r * 2}, c, 1); }
inline void DrawCylinder(Vector3 p, float rt, float rb, float h, int, Color c) { kl_o(rt < rb * .1f ? 4 : 2, {p.x, p.y + h / 2, p.z}, {rb * 2, h, rb * 2}, c); }
inline void DrawCapsule(Vector3 a, Vector3 b, float r, int, int, Color c) { Vector3 m = Vector3Lerp(a, b, .5f); kl_o(5, m, {r * 2, Vector3Distance(a, b) + 2 * r, r * 2}, c); }
inline void DrawPlane(Vector3 p, Vector2 s, Color c) { kl_o(3, p, {s.x, 1, s.y}, c); }
inline void DrawLine3D(Vector3 a, Vector3 b, Color c) { kl_line3(a.x, a.y, a.z, b.x, b.y, b.z, kl_c(c)); }
inline void DrawGrid(int n, float s) { kl_grid(n, s); }
inline void DrawBoundingBox(BoundingBox b, Color c) { DrawCubeWiresV(Vector3Lerp(b.min, b.max, .5f), Vector3Subtract(b.max, b.min), c); }
