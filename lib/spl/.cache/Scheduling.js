_declareMethodList_3(["Function"], "Scheduling", [[
  ["scheduleAfter"],
  ["self/0", "delay"],
  "eyA6c2VsZi8wIDpkZWxheSBGbG9hdCB8CgkJc2VsZi8wLnVuY2hlY2tlZFNjaGVkdWxlQWZ0ZXIoZGVsYXkpCgl9",
  function (_self_0, _delay) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _delay",
    );

    _delay = _Float_1(_delay);
    return _uncheckedScheduleAfter_2(_self_0, _delay);
  },
], [
  ["scheduleAfterWith"],
  ["self/1", "delay", "anObject"],
  "eyA6c2VsZi8xIDpkZWxheSBGbG9hdCA6YW5PYmplY3QgfAoJCXNlbGYvMS51bmNoZWNrZWRTY2hlZHVsZUFmdGVyV2l0aChkZWxheSwgYW5PYmplY3QpCgl9",
  function (_self_1, _delay, _anObject) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _delay, _anObject",
    );

    _delay = _Float_1(_delay);
    return _uncheckedScheduleAfterWith_3(_self_1, _delay, _anObject);
  },
], [
  ["scheduleAt"],
  ["self", "time"],
  "eyA6c2VsZiA6dGltZSB8CgkJbGV0IHQwID0gc3lzdGVtLmFic29sdXRlVGltZTsKCQlzZWxmLnNjaGVkdWxlQWZ0ZXIodGltZSAtIHQwKQoJfQ==",
  function (_self, _time) {
    let _t0 = _absoluteTime_1(_system);
    return _scheduleAfter_2(_self, _hyphenMinus_2(_time, _t0));
  },
], [
  ["scheduleAtWith"],
  ["self", "time", "anObject"],
  "eyA6c2VsZiA6dGltZSA6YW5PYmplY3QgfAoJCWxldCB0MCA9IHN5c3RlbS5hYnNvbHV0ZVRpbWU7CgkJc2VsZi5zY2hlZHVsZUFmdGVyV2l0aCgKCQkJdGltZSAtIHQwLAoJCQlhbk9iamVjdAoJCSkKCX0=",
  function (_self, _time, _anObject) {
    let _t0 = _absoluteTime_1(_system);
    return _scheduleAfterWith_3(_self, _hyphenMinus_2(_time, _t0), _anObject);
  },
], [
  ["scheduleEvery"],
  ["self/0", "delay"],
  "eyA6c2VsZi8wIDpkZWxheSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmXzA7CgkJY29uc3QgcDIgPSBfZGVsYXk7CgkJcmV0dXJuIHNldEludGVydmFsKHAxLCBwMiAqIDEwMDAuMCk7CgkJPgoJfQ==",
  function (_self_0, _delay) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _delay",
    );
    const p1 = _self_0;
    const p2 = _delay;
    return setInterval(p1, p2 * 1000.0);
  },
], [
  ["uncheckedScheduleAfter"],
  ["self/0", "delay"],
  "eyA6c2VsZi8wIDpkZWxheSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmXzA7CgkJY29uc3QgcDIgPSBfZGVsYXk7CgkJcmV0dXJuIHNldFRpbWVvdXQocDEsIHAyICogMTAwMC4wKTsKCQk+Cgl9",
  function (_self_0, _delay) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0, _delay",
    );
    const p1 = _self_0;
    const p2 = _delay;
    return setTimeout(p1, p2 * 1000.0);
  },
], [
  ["uncheckedScheduleAfterWith"],
  ["self/1", "delay", "anObject"],
  "eyA6c2VsZi8xIDpkZWxheSA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZl8xOwoJCWNvbnN0IHAyID0gX2RlbGF5OwoJCWNvbnN0IHAzID0gX2FuT2JqZWN0OwoJCXJldHVybiBzZXRUaW1lb3V0KHAxLCBwMiAqIDEwMDAuMCwgcDMpOwoJCT4KCX0=",
  function (_self_1, _delay, _anObject) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _delay, _anObject",
    );
    const p1 = _self_1;
    const p2 = _delay;
    const p3 = _anObject;
    return setTimeout(p1, p2 * 1000.0, p3);
  },
]]);
_declareMethodList_3(["Float"], "Scheduling", [[
  ["cancel"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNsZWFyVGltZW91dChwMSk7CgkJPgoJCW5pbAoJfQ==",
  function (_self) {
    const p1 = _self;
    clearTimeout(p1);
    return null;
  },
]]);
_declareType_6("Timeout", true, "Scheduling", ["@Object"], [], null);
_declareMethodList_3(["Timeout"], "Scheduling", [[
  ["cancel"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNsZWFyVGltZW91dChwMSk7CgkJPgoJCW5pbAoJfQ==",
  function (_self) {
    const p1 = _self;
    clearTimeout(p1);
    return null;
  },
]]);
