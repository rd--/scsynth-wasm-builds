_declareType_6("UgenGraph", true, "UgenGraph", ["@Object"], [], null);
_declareMethodList_3(["UgenGraph"], "UgenGraph", [[
  ["constantList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogVWdlbkdyYXBoIC0+IEZsb2F0W10gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5jb25zdGFudEFycmF5OwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.constantArray;
  },
], [
  ["controlList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTovKiBVZ2VuR3JhcGggLT4gTG9jYWxDb250cm9sW10gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5jb250cm9sQXJyYXk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.controlArray;
  },
], [
  ["encode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogVWdlbkdyYXBoIC0+IEJ5dGVBcnJheSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHNjLmdyYXBoRW5jb2RlU3luZGVmKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return sc.graphEncodeSyndef(p1);
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogVWdlbkdyYXBoIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLm5hbWU7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.name;
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyduYW1lJywgJ3VnZW5MaXN0JywgJ2NvbnN0YW50TGlzdCcsICdjb250cm9sTGlzdCddCgl9",
  function (_self) {
    return ["name", "ugenList", "constantList", "controlList"];
  },
], [
  ["send"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1lc3NhZ2UgPSBPc2NNZXNzYWdlKCcvZF9yZWN2JywgW3NlbGYuZW5jb2RlXSk7CgkJc3lzdGVtLnNjU3ludGguc2VuZE9zYyhtZXNzYWdlKQoJfQ==",
  function (_self) {
    let _message = _OscMessage_2("/d_recv", [_encode_1(_self)]);
    return _sendOsc_2(_scSynth_1(_system), _message);
  },
], [
  ["ugenList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogVWdlbkdyYXBoIC0+IFVnZW5bXSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLnVnZW5BcnJheTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.ugenArray;
  },
]]);
_declareMethodList_3(["String"], "UgenGraph", [[
  ["UgenGraph"],
  ["self", "ugen"],
  "eyA6c2VsZiA6dWdlbiB8CgkJc2VsZi51Z2VuR3JhcGhBdCgKCQkJdWdlbi5idXNPZmZzZXQsCgkJCXVnZW4KCQkpCgl9",
  function (_self, _ugen) {
    return _ugenGraphAt_3(_self, _busOffset_1(_ugen), _ugen);
  },
], [
  ["ugenGraphAt"],
  ["self", "bus", "ugen"],
  "eyA6c2VsZiA6YnVzIDp1Z2VuIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYnVzOwoJCWNvbnN0IHAzID0gX3VnZW47CgkJcmV0dXJuIHNjLm1ha2VVZ2VuR3JhcGgocDEsIHNjLndyYXBPdXQocDIsIHAzKSk7CgkJPgoJfQ==",
  function (_self, _bus, _ugen) {
    const p1 = _self;
    const p2 = _bus;
    const p3 = _ugen;
    return sc.makeUgenGraph(p1, sc.wrapOut(p2, p3));
  },
]]);
