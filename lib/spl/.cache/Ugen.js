_declareType_6("Ugen", true, "Ugen", ["@Object", "@Number"], [], null);
_declareMethodList_3(["Ugen"], "Ugen", [[
  ["adaptToFractionAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBGbG9hdChvcGVyYW5kKSwgYUZ1bmN0aW9uLzIpCgl9",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    return _adaptToNumberAndApply_3(_self, _Float_1(_operand), _aFunction_2);
  },
], [
  ["adaptToIntegerAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBGbG9hdChvcGVyYW5kKSwgYUZ1bmN0aW9uLzIpCgl9",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    return _adaptToNumberAndApply_3(_self, _Float_1(_operand), _aFunction_2);
  },
], [
  ["adaptToNumberAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWxldCBtZXRob2ROYW1lID0gYUZ1bmN0aW9uLzIubmFtZTsKCQlsZXQgbWV0aG9kTmFtZVdpdGhvdXRBcml0eSA9IG1ldGhvZE5hbWUuYWxsQnV0TGFzdCgyKTsKCQlsZXQgbWV0aG9kID0gc3lzdGVtLm1ldGhvZExvb2t1cEF0VHlwZSgKCQkJbWV0aG9kTmFtZVdpdGhvdXRBcml0eSwKCQkJMkwsCgkJCSdVZ2VuJwoJCSk7CgkJbWV0aG9kLmNvbXBpbGVkRnVuY3Rpb24uYmluYXJ5QXBwbHkob3BlcmFuZCwgc2VsZikKCX0=",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    let _methodName = _name_1(_aFunction_2);
    let _methodNameWithoutArity = _allButLast_2(_methodName, 2n);
    let _method = _methodLookupAtType_4(
      _system,
      _methodNameWithoutArity,
      2n,
      "Ugen",
    );
    return _binaryApply_3(_compiledFunction_1(_method), _operand, _self);
  },
], [["isScalar"], ["self"], "eyA6c2VsZiB8CgkJZmFsc2UKCX0=", function (_self) {
  return false;
}], [
  ["port"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlsZXQgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucG9ydDsKCQk+Cgl9",
  function (_self) {
    let p1 = _self;
    return p1.port;
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnNjVWdlbi5wcmludFN0cmluZywKCQkJc2VsZi5wb3J0LnByaW50U3RyaW5nCgkJXS5zdHJpbmdJbnRlcmNhbGF0ZSgnOicpCgl9",
  function (_self) {
    return _stringIntercalate_2([
      _printString_1(_scUgen_1(_self)),
      _printString_1(_port_1(_self)),
    ], ":");
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydzY1VnZW4nLCAncG9ydCddCgl9",
  function (_self) {
    return ["scUgen", "port"];
  },
], [
  ["scUgen"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlsZXQgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuc2NVZ2VuOwoJCT4KCX0=",
  function (_self) {
    let p1 = _self;
    return p1.scUgen;
  },
]]);
_declareMethodList_3(["String"], "Ugen", [[
  ["encodeUgen"],
  ["self", "ugen"],
  "eyA6c2VsZiA6dWdlbiB8CgkJc2VsZi5lbmNvZGVVZ2VuQXQoCgkJCXVnZW4uYnVzT2Zmc2V0LAoJCQl1Z2VuCgkJKQoJfQ==",
  function (_self, _ugen) {
    return _encodeUgenAt_3(_self, _busOffset_1(_ugen), _ugen);
  },
], [
  ["encodeUgenAt"],
  ["self", "bus", "ugen"],
  "eyA6c2VsZiA6YnVzIDp1Z2VuIHwKCQk8cHJpbWl0aXZlOgoJCWxldCBwMSA9IF9zZWxmOwoJCWxldCBwMiA9IF9idXM7CgkJbGV0IHAzID0gX3VnZW47CgkJcmV0dXJuIHNjLmVuY29kZVVnZW4ocDEsIHNjLndyYXBPdXQocDIsIHAzKSk7CgkJPgoJfQ==",
  function (_self, _bus, _ugen) {
    let p1 = _self;
    let p2 = _bus;
    let p3 = _ugen;
    return sc.encodeUgen(p1, sc.wrapOut(p2, p3));
  },
], [
  ["kr"],
  ["self", "defaultValue"],
  "eyA6c2VsZiA6ZGVmYXVsdFZhbHVlIHwKCQlzZWxmLm5hbWVkQ29udHJvbChkZWZhdWx0VmFsdWUpCgl9",
  function (_self, _defaultValue) {
    return _namedControl_2(_self, _defaultValue);
  },
], [
  ["namedControl"],
  ["self", "defaultValue"],
  "eyA6c2VsZiA6ZGVmYXVsdFZhbHVlIHwKCQk8cHJpbWl0aXZlOgoJCWxldCBwMSA9IF9zZWxmOwoJCWxldCBwMiA9IF9kZWZhdWx0VmFsdWU7CgkJcmV0dXJuIHNjLmxvY2FsQ29udHJvbElucHV0KHAxLCAtMSwgcDIpOwoJCT4KCX0=",
  function (_self, _defaultValue) {
    let p1 = _self;
    let p2 = _defaultValue;
    return sc.localControlInput(p1, -1, p2);
  },
]]);
_declareMethodList_3(["List"], "Ugen", [[
  ["busOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogWydidXNPZmZzZXQnLCBzZWxmLnNpemVdLnByaW50TGluZTsgKi8KCQlzZWxmLnNpemUuY2FzZU9mKAoJCQlbCgkJCQkyTCAtPiB7CgkJCQkJc3lzdGVtLnByZWZlcmVuY2UoCgkJCQkJCVsKCQkJCQkJCSdTY1N5bnRoJwoJCQkJCQkJJ091dHB1dHMnCgkJCQkJCQknU3RlcmVvJwoJCQkJCQkJJ0J1c09mZnNldCcKCQkJCQkJXSwKCQkJCQkJMEwKCQkJCQkpCgkJCQl9LAoJCQkJc3lzdGVtLnNjU3ludGgubWFpbk91dHB1dHMgLT4gewoJCQkJCXN5c3RlbS5wcmVmZXJlbmNlKAoJCQkJCQlbCgkJCQkJCQknU2NTeW50aCcKCQkJCQkJCSdPdXRwdXRzJwoJCQkJCQkJJ01haW4nCgkJCQkJCQknQnVzT2Zmc2V0JwoJCQkJCQldLAoJCQkJCQkwTAoJCQkJCSkKCQkJCX0KCQkJXQoJCSkgewoJCQkwCgkJfQoJfQ==",
  function (_self) {
    return _caseOf_3(_size_1(_self), [
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return _preference_3(_system, [
          "ScSynth",
          "Outputs",
          "Stereo",
          "BusOffset",
        ], 0n);
      }),
      _hyphenMinusGreaterThanSign_2(
        _mainOutputs_1(_scSynth_1(_system)),
        function () {
          return _preference_3(_system, [
            "ScSynth",
            "Outputs",
            "Main",
            "BusOffset",
          ], 0n);
        },
      ),
    ], function () {
      return 0n;
    });
  },
]]);
_declareMethodList_3(["Ugen"], "Ugen", [[
  ["busOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnByZWZlcmVuY2UoCgkJCVsKCQkJCSdTY1N5bnRoJwoJCQkJJ091dHB1dHMnCgkJCQknTW9ubycKCQkJCSdCdXNPZmZzZXQnCgkJCV0sCgkJCTBMCgkJKQoJfQ==",
  function (_self) {
    return _preference_3(
      _system,
      ["ScSynth", "Outputs", "Mono", "BusOffset"],
      0n,
    );
  },
]]);
_declareMethodList_3(["Ugen", "List"], "Ugen", [[
  ["printUgenGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlsZXQgcDEgPSBfc2VsZjsKCQlzYy5wcmludFN5bmRlZk9mQXQocDEsIHAxLmJ1c09mZnNldCk7CgkJPgoJCW5pbAoJfQ==",
  function (_self) {
    let p1 = _self;
    sc.printSyndefOfAt(p1, p1.busOffset);
    return null;
  },
]]);
