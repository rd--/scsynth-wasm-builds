_declareType_6("Ugen", true, "Ugen", ["@Object", "@Number"], [], null);
_declareMethodList_3(["Ugen"], "Ugen", [[
  ["adaptToFractionAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBGbG9hdChvcGVyYW5kKSwgYUZ1bmN0aW9uLzIpCgl9",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _adaptToNumberAndApply_3(_self, _Float_1(_operand), _aFunction_2);
  }, ["self", "operand", "aFunction/2"]),
], [
  ["adaptToIntegerAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBGbG9hdChvcGVyYW5kKSwgYUZ1bmN0aW9uLzIpCgl9",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _adaptToNumberAndApply_3(_self, _Float_1(_operand), _aFunction_2);
  }, ["self", "operand", "aFunction/2"]),
], [
  ["adaptToNumberAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNsLmFwcGx5R2VuZXJpY0F0KAoJCQlzbC5uYW1lV2l0aG91dEFyaXR5KF9hRnVuY3Rpb25fMi5uYW1lKSwKCQkJW19vcGVyYW5kLCBfc2VsZl0sCgkJCSdVZ2VuJwoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Primitive */
    return sl.applyGenericAt(
      sl.nameWithoutArity(_aFunction_2.name),
      [_operand, _self],
      "Ugen",
    );
  }, ["self", "operand", "aFunction/2"]),
], [
  ["isScalar"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
], [
  ["port"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnBvcnQ+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.port;
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnNjVWdlbi5wcmludFN0cmluZywKCQkJc2VsZi5wb3J0LnByaW50U3RyaW5nCgkJXS5zdHJpbmdJbnRlcmNhbGF0ZSgnOicpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringIntercalate_2([
      _printString_1(_scUgen_1(_self)),
      _printString_1(_port_1(_self)),
    ], ":");
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydzY1VnZW4nLCAncG9ydCddCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["scUgen", "port"];
  }, ["self"]),
], [
  ["scUgen"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNjVWdlbj4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.scUgen;
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Ugen", [[
  ["encodeUgen"],
  ["self", "ugen"],
  "eyA6c2VsZiA6dWdlbiB8CgkJc2VsZi5lbmNvZGVVZ2VuQXQoCgkJCXVnZW4uYnVzT2Zmc2V0LAoJCQl1Z2VuCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _ugen) {
    /* Statements */
    return _encodeUgenAt_3(_self, _busOffset_1(_ugen), _ugen);
  }, ["self", "ugen"]),
], [
  ["encodeUgenAt"],
  ["self", "bus", "ugen"],
  "eyA6c2VsZiA6YnVzIDp1Z2VuIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuZW5jb2RlVWdlbihfc2VsZiwgc2Mud3JhcE91dChfYnVzLCBfdWdlbikpOz4KCX0=",
  sl.annotateFunction(function (_self, _bus, _ugen) {
    /* Primitive */
    return sc.encodeUgen(_self, sc.wrapOut(_bus, _ugen));
  }, ["self", "bus", "ugen"]),
], [
  ["kr"],
  ["self", "defaultValue"],
  "eyA6c2VsZiA6ZGVmYXVsdFZhbHVlIHwKCQlzZWxmLm5hbWVkQ29udHJvbChkZWZhdWx0VmFsdWUpCgl9",
  sl.annotateFunction(function (_self, _defaultValue) {
    /* Statements */
    return _namedControl_2(_self, _defaultValue);
  }, ["self", "defaultValue"]),
], [
  ["namedControl"],
  ["self", "defaultValue"],
  "eyA6c2VsZiA6ZGVmYXVsdFZhbHVlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MubG9jYWxDb250cm9sSW5wdXQoX3NlbGYsIC0xLCBfZGVmYXVsdFZhbHVlKTs+Cgl9",
  sl.annotateFunction(function (_self, _defaultValue) {
    /* Primitive */
    return sc.localControlInput(_self, -1, _defaultValue);
  }, ["self", "defaultValue"]),
]]);
_declareMethodList_3(["List"], "Ugen", [[
  ["busOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogWydidXNPZmZzZXQnLCBzZWxmLnNpemVdLnByaW50TGluZTsgKi8KCQlzZWxmLnNpemUuY2FzZU9mKAoJCQlbCgkJCQkyIC0+IHsKCQkJCQlzeXN0ZW0ucHJlZmVyZW5jZSgnU2NTeW50aC9PdXRwdXRzL1N0ZXJlby9CdXNPZmZzZXQnLCAwKQoJCQkJfSwKCQkJCXN5c3RlbS5zY1N5bnRoLm1haW5PdXRwdXRzIC0+IHsKCQkJCQlzeXN0ZW0ucHJlZmVyZW5jZSgnU2NTeW50aC9PdXRwdXRzL01haW4vQnVzT2Zmc2V0JywgMCkKCQkJCX0KCQkJXQoJCSkgewoJCQkwCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _size_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return _preference_3(
              _system,
              "ScSynth/Outputs/Stereo/BusOffset",
              0n,
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          _mainOutputs_1(_scSynth_1(_system)),
          sl.annotateFunction(function () {
            /* Statements */
            return _preference_3(_system, "ScSynth/Outputs/Main/BusOffset", 0n);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Ugen"], "Ugen", [[
  ["busOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnByZWZlcmVuY2UoJ1NjU3ludGgvT3V0cHV0cy9Nb25vL0J1c09mZnNldCcsIDApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _preference_3(_system, "ScSynth/Outputs/Mono/BusOffset", 0n);
  }, ["self"]),
]]);
_declareMethodList_3(["Ugen", "List"], "Ugen", [[
  ["printUgenGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLnByaW50U3luZGVmT2ZBdChfc2VsZiwgX3NlbGYuYnVzT2Zmc2V0KTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.printSyndefOfAt(_self, _self.busOffset);
  }, ["self"]),
]]);
