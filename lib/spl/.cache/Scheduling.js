_declareMethodList_3(["Function"], "Scheduling", [[
  ["scheduleAfter"],
  ["self/0", "delay"],
  "eyA6c2VsZi8wIDpkZWxheSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBmbG9hdERlbGF5ID0gc2wudG9GbG9hdChfZGVsYXkpOwoJCXJldHVybiBzZXRUaW1lb3V0KF9zZWxmXzAsIGZsb2F0RGVsYXkgKiAxMDAwKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self_0, _delay) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _delay",
    ); /* Primitive */
    const floatDelay = sl.toFloat(_delay);
    return setTimeout(_self_0, floatDelay * 1000);
  }, ["self/0", "delay"]),
], [
  ["scheduleAfterWith"],
  ["self/1", "delay", "anObject"],
  "eyA6c2VsZi8xIDpkZWxheSA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgZmxvYXREZWxheSA9IHNsLnRvRmxvYXQoX2RlbGF5KTsKCQlyZXR1cm4gc2V0VGltZW91dChfc2VsZl8xLCBmbG9hdERlbGF5ICogMTAwMCwgX2FuT2JqZWN0KTsKCQk+Cgl9",
  sl.annotateFunction(function (_self_1, _delay, _anObject) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _delay, _anObject",
    ); /* Primitive */
    const floatDelay = sl.toFloat(_delay);
    return setTimeout(_self_1, floatDelay * 1000, _anObject);
  }, ["self/1", "delay", "anObject"]),
], [
  ["scheduleAt"],
  ["self", "time"],
  "eyA6c2VsZiA6dGltZSB8CgkJbGV0IHQwID0gc3lzdGVtLmFic29sdXRlVGltZTsKCQlzZWxmLnNjaGVkdWxlQWZ0ZXIodGltZSAtIHQwKQoJfQ==",
  sl.annotateFunction(function (_self, _time) {
    /* Statements */
    let _t0 = _absoluteTime_1(_system);
    return _scheduleAfter_2(_self, _hyphenMinus_2(_time, _t0));
  }, ["self", "time"]),
], [
  ["scheduleAtWith"],
  ["self", "time", "anObject"],
  "eyA6c2VsZiA6dGltZSA6YW5PYmplY3QgfAoJCWxldCB0MCA9IHN5c3RlbS5hYnNvbHV0ZVRpbWU7CgkJc2VsZi5zY2hlZHVsZUFmdGVyV2l0aCh0aW1lIC0gdDAsIGFuT2JqZWN0KQoJfQ==",
  sl.annotateFunction(function (_self, _time, _anObject) {
    /* Statements */
    let _t0 = _absoluteTime_1(_system);
    return _scheduleAfterWith_3(_self, _hyphenMinus_2(_time, _t0), _anObject);
  }, ["self", "time", "anObject"]),
], [
  ["scheduleEvery"],
  ["self/0", "delay"],
  "eyA6c2VsZi8wIDpkZWxheSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBmbG9hdERlbGF5ID0gc2wudG9GbG9hdChfZGVsYXkpOwoJCXJldHVybiBzZXRJbnRlcnZhbChfc2VsZl8wLCBmbG9hdERlbGF5ICogMTAwMCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self_0, _delay) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _delay",
    ); /* Primitive */
    const floatDelay = sl.toFloat(_delay);
    return setInterval(_self_0, floatDelay * 1000);
  }, ["self/0", "delay"]),
]]);
_declareMethodList_3(["Float"], "Scheduling", [[
  ["cancel"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljbGVhclRpbWVvdXQoX3NlbGYpOwoJCT4KCQluaWwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    clearTimeout(_self);
    /* Statements */
    return null;
  }, ["self"]),
]]);
_declareType_6("Timeout", true, "Scheduling", ["@Object"], [], null);
_declareMethodList_3(["Timeout"], "Scheduling", [[
  ["cancel"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljbGVhclRpbWVvdXQoX3NlbGYpOwoJCT4KCQluaWwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    clearTimeout(_self);
    /* Statements */
    return null;
  }, ["self"]),
]]);
