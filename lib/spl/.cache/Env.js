_declareType_6("Env", true, "Env", ["@Object"], [], null);
_declareMethodList_3(["Env"], "Env", [[
  ["circle"],
  ["self", "timeFromLastToFirst", "curve"],
  "eyA6c2VsZiA6dGltZUZyb21MYXN0VG9GaXJzdCA6Y3VydmUgfAoJCWxldCBmaXJzdDBUaGVuMSA9IGxhdGNoKGRjKDEpLCBpbXB1bHNlKDAsIDApKTsKCQlzZWxmLnJlbGVhc2VOb2RlLmlzTmlsLmlmIHsKCQkJc2VsZi5sZXZlbHMgOj0gWzBdICsrIHNlbGYubGV2ZWxzICsrIFswXTsKCQkJc2VsZi5jdXJ2ZXMgOj0gW2N1cnZlXSArKyBzZWxmLmN1cnZlcy5MaXN0LmV4dGVuZFdyYXAoc2VsZi50aW1lcy5zaXplKSArKyBbJ2xpbiddOwoJCQlzZWxmLnRpbWVzICA6PSBbZmlyc3QwVGhlbjEgKiB0aW1lRnJvbUxhc3RUb0ZpcnN0XSArKyBzZWxmLnRpbWVzICsrIFtJbmZpbml0eV07CgkJCXNlbGYucmVsZWFzZU5vZGUgOj0gc2VsZi5sZXZlbHMuc2l6ZSAtIDIKCQl9IHsKCQkJc2VsZi5sZXZlbHMgOj0gWzBdICsrIHNlbGYubGV2ZWxzOwoJCQlzZWxmLmN1cnZlcyA6PSBbY3VydmVdICsrIHNlbGYuY3VydmVzLkxpc3QuZXh0ZW5kV3JhcChzZWxmLnRpbWVzLnNpemUpOwoJCQlzZWxmLnRpbWVzICA6PSBbZmlyc3QwVGhlbjEgKiB0aW1lRnJvbUxhc3RUb0ZpcnN0XSArKyBzZWxmLnRpbWVzOwoJCQlzZWxmLnJlbGVhc2VOb2RlIDo9IHNlbGYucmVsZWFzZU5vZGUgKyAxCgkJfTsKCQlzZWxmLmxvb3BOb2RlIDo9IDA7CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _timeFromLastToFirst, _curve) {
    /* Statements */
    let _first0Then1 = _latch_2(_dc_1(1n), _impulse_2(0n, 0n));
    _if_3(
      _isNil_1(_releaseNode_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        _levelsMutateInPlace_2(
          _self,
          _plusSignPlusSign_2(_plusSignPlusSign_2([0n], _levels_1(_self)), [
            0n,
          ]),
        );
        _curvesMutateInPlace_2(
          _self,
          _plusSignPlusSign_2(
            _plusSignPlusSign_2(
              [_curve],
              _extendWrap_2(
                _List_1(_curves_1(_self)),
                _size_1(_times_1(_self)),
              ),
            ),
            ["lin"],
          ),
        );
        _timesMutateInPlace_2(
          _self,
          _plusSignPlusSign_2(
            _plusSignPlusSign_2([
              _asterisk_2(_first0Then1, _timeFromLastToFirst),
            ], _times_1(_self)),
            [Infinity],
          ),
        );
        return _releaseNodeMutateInPlace_2(
          _self,
          _hyphenMinus_2(_size_1(_levels_1(_self)), 2n),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _levelsMutateInPlace_2(
          _self,
          _plusSignPlusSign_2([0n], _levels_1(_self)),
        );
        _curvesMutateInPlace_2(
          _self,
          _plusSignPlusSign_2(
            [_curve],
            _extendWrap_2(_List_1(_curves_1(_self)), _size_1(_times_1(_self))),
          ),
        );
        _timesMutateInPlace_2(
          _self,
          _plusSignPlusSign_2(
            [_asterisk_2(_first0Then1, _timeFromLastToFirst)],
            _times_1(_self),
          ),
        );
        return _releaseNodeMutateInPlace_2(
          _self,
          _plusSign_2(_releaseNode_1(_self), 1n),
        );
      }, []),
    );
    _loopNodeMutateInPlace_2(_self, 0n);
    return _self;
  }, ["self", "timeFromLastToFirst", "curve"]),
], [
  ["coordinateList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLmVudkNvb3JkKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.envCoord(_self);
  }, ["self"]),
], [
  ["curves"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmN1cnZlczs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.curves;
  }, ["self"]),
], [
  ["curvesMutateInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IF9zZWxmLmN1cnZlcyA9IF9hbk9iamVjdDsgcmV0dXJuIF9hbk9iamVjdDs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.curves = _anObject;
    return _anObject;
  }, ["self", "anObject"]),
], [
  ["envToEnvGen", "asEnvGenWithDoneAction"],
  ["self", "gate", "doneAction"],
  "eyA6c2VsZiA6Z2F0ZSA6ZG9uZUFjdGlvbiB8CgkJZW52R2VuKGdhdGUsIDEsIDAsIDEsIGRvbmVBY3Rpb24sIHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _gate, _doneAction) {
    /* Statements */
    return _envGen_6(_gate, 1n, 0n, 1n, _doneAction, _self);
  }, ["self", "gate", "doneAction"]),
], [
  ["envToEnvGen", "asEnvGen"],
  ["self", "gate"],
  "eyA6c2VsZiA6Z2F0ZSB8CgkJZW52R2VuKGdhdGUsIDEsIDAsIDEsIDAsIHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _gate) {
    /* Statements */
    return _envGen_6(_gate, 1n, 0n, 1n, 0n, _self);
  }, ["self", "gate"]),
], [
  ["levels"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxldmVsczs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.levels;
  }, ["self"]),
], [
  ["levelsMutateInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IF9zZWxmLmxldmVscyA9IF9hbk9iamVjdDsgcmV0dXJuIF9hbk9iamVjdDs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.levels = _anObject;
    return _anObject;
  }, ["self", "anObject"]),
], [
  ["loopNode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxvb3BOb2RlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.loopNode;
  }, ["self"]),
], [
  ["loopNodeMutateInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IF9zZWxmLmxvb3BOb2RlID0gX2FuT2JqZWN0OyByZXR1cm4gX2FuT2JqZWN0Oz4KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.loopNode = _anObject;
    return _anObject;
  }, ["self", "anObject"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydsZXZlbHMnLCAndGltZXMnLCAnY3VydmVzJywgJ3JlbGVhc2VOb2RlJywgJ2xvb3BOb2RlJywgJ29mZnNldCddCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["levels", "times", "curves", "releaseNode", "loopNode", "offset"];
  }, ["self"]),
], [
  ["releaseNode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJlbGVhc2VOb2RlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.releaseNode;
  }, ["self"]),
], [
  ["releaseNodeMutateInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IF9zZWxmLnJlbGVhc2VOb2RlID0gX2FuT2JqZWN0OyByZXR1cm4gX2FuT2JqZWN0Oz4KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.releaseNode = _anObject;
    return _anObject;
  }, ["self", "anObject"]),
], [
  ["times"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRpbWVzOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.times;
  }, ["self"]),
], [
  ["timesMutateInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IF9zZWxmLnRpbWVzID0gX2FuT2JqZWN0OyByZXR1cm4gX2FuT2JqZWN0Oz4KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.times = _anObject;
    return _anObject;
  }, ["self", "anObject"]),
]]);
