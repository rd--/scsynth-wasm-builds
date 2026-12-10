_declareType_6("UgenGraph", true, "UgenGraph", ["@Object"], [], null);
_declareMethodList_3(["UgenGraph"], "UgenGraph", [[
  ["constantList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbnN0YW50QXJyYXk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.constantArray;
  }, ["self"]),
], [
  ["controlList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbnRyb2xBcnJheT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.controlArray;
  }, ["self"]),
], [
  ["encode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLmdyYXBoRW5jb2RlU3luZGVmKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.graphEncodeSyndef(_self);
  }, ["self"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5hbWU+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyduYW1lJywgJ3VnZW5MaXN0JywgJ2NvbnN0YW50TGlzdCcsICdjb250cm9sTGlzdCddCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["name", "ugenList", "constantList", "controlList"];
  }, ["self"]),
], [
  ["send"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1lc3NhZ2UgPSBPc2NNZXNzYWdlKCcvZF9yZWN2JywgW3NlbGYuZW5jb2RlXSk7CgkJc3lzdGVtLnNjU3ludGguc2VuZE9zYyhtZXNzYWdlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _message = _OscMessage_2("/d_recv", [_encode_1(_self)]);
    return _sendOsc_2(_scSynth_1(_system), _message);
  }, ["self"]),
], [
  ["ugenList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnVnZW5BcnJheT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.ugenArray;
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "UgenGraph", [[
  ["UgenGraph"],
  ["self", "ugen"],
  "eyA6c2VsZiA6dWdlbiB8CgkJc2VsZi51Z2VuR3JhcGhBdCgKCQkJdWdlbi5idXNPZmZzZXQsCgkJCXVnZW4KCQkpCgl9",
  sl.annotateFunction(function (_self, _ugen) {
    /* Statements */
    return _ugenGraphAt_3(_self, _busOffset_1(_ugen), _ugen);
  }, ["self", "ugen"]),
], [
  ["ugenGraphAt"],
  ["self", "bus", "ugen"],
  "eyA6c2VsZiA6YnVzIDp1Z2VuIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MubWFrZVVnZW5HcmFwaChfc2VsZiwgc2Mud3JhcE91dChfYnVzLCBfdWdlbikpOz4KCX0=",
  sl.annotateFunction(function (_self, _bus, _ugen) {
    /* Primitive */
    return sc.makeUgenGraph(_self, sc.wrapOut(_bus, _ugen));
  }, ["self", "bus", "ugen"]),
]]);
