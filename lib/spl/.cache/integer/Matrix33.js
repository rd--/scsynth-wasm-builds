/*  Requires: CartesianCoordinates  */

_declareType_6("Matrix33", false, "Matrix33", ["@Object", "@Equal"], [
  "elements",
], null);
_declareMethodList_3(["Matrix33"], "Matrix33", [[
  ["applyTo"],
  ["self", "vector"],
  "eyA6c2VsZiA6dmVjdG9yIHwKCQlsZXQgW2EsIGIsIGMsIGQsIGUsIGYsIGcsIGgsIGldID0gc2VsZi5lbGVtZW50czsKCQlsZXQgW3gsIHksIHpdID0gdmVjdG9yLkxpc3Q7CgkJQ2FydGVzaWFuQ29vcmRpbmF0ZXMoCgkJCShhICogeCkgKyAoYiAqIHkpICsgKGMgKiB6KSwKCQkJKGQgKiB4KSArIChlICogeSkgKyAoZiAqIHopLAoJCQkoZyAqIHgpICsgKGggKiB5KSArIChpICogeikKCQkpCgl9",
  sl.annotateFunction(function (_self, _vector) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_elements_1(_self), 9n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    let _d = _at_2(__SplVar1, 4n);
    let _e = _at_2(__SplVar1, 5n);
    let _f = _at_2(__SplVar1, 6n);
    let _g = _at_2(__SplVar1, 7n);
    let _h = _at_2(__SplVar1, 8n);
    let _i = _at_2(__SplVar1, 9n);
    let __SplVar2 = _assertIsOfSize_2(_List_1(_vector), 3n);
    let _x = _at_2(__SplVar2, 1n);
    let _y = _at_2(__SplVar2, 2n);
    let _z = _at_2(__SplVar2, 3n);
    return _CartesianCoordinates_3(
      _plusSign_2(
        _plusSign_2(_asterisk_2(_a, _x), _asterisk_2(_b, _y)),
        _asterisk_2(_c, _z),
      ),
      _plusSign_2(
        _plusSign_2(_asterisk_2(_d, _x), _asterisk_2(_e, _y)),
        _asterisk_2(_f, _z),
      ),
      _plusSign_2(
        _plusSign_2(_asterisk_2(_g, _x), _asterisk_2(_h, _y)),
        _asterisk_2(_i, _z),
      ),
    );
  }, ["self", "vector"]),
], [
  ["components"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbGVtZW50cy5jb3B5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_elements_1(_self));
  }, ["self"]),
], [
  ["determinant"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjLCBkLCBlLCBmLCBnLCBoLCBpXSA9IHNlbGYuZWxlbWVudHM7CgkJKGEgKiBlICogaSkgKyAoYiAqIGYgKiBnKSArIChjICogZCAqIGgpIC0gKGMgKiBlICogZykgLSAoYiAqIGQgKiBpKSAtIChhICogZiAqIGgpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_elements_1(_self), 9n);
    let _a = _at_2(__SplVar3, 1n);
    let _b = _at_2(__SplVar3, 2n);
    let _c = _at_2(__SplVar3, 3n);
    let _d = _at_2(__SplVar3, 4n);
    let _e = _at_2(__SplVar3, 5n);
    let _f = _at_2(__SplVar3, 6n);
    let _g = _at_2(__SplVar3, 7n);
    let _h = _at_2(__SplVar3, 8n);
    let _i = _at_2(__SplVar3, 9n);
    return _hyphenMinus_2(
      _hyphenMinus_2(
        _hyphenMinus_2(
          _plusSign_2(
            _plusSign_2(
              _asterisk_2(_asterisk_2(_a, _e), _i),
              _asterisk_2(_asterisk_2(_b, _f), _g),
            ),
            _asterisk_2(_asterisk_2(_c, _d), _h),
          ),
          _asterisk_2(_asterisk_2(_c, _e), _g),
        ),
        _asterisk_2(_asterisk_2(_b, _d), _i),
      ),
      _asterisk_2(_asterisk_2(_a, _f), _h),
    );
  }, ["self"]),
], [
  ["identityInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbGVtZW50cyA6PSBbCgkJCTEsIDAsIDAsCgkJCTAsIDEsIDAsCgkJCTAsIDAsIDEKCQldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _elementsMutateInPlace_2(_self, [
      1n,
      0n,
      0n,
      0n,
      1n,
      0n,
      0n,
      0n,
      1n,
    ]);
  }, ["self"]),
], [
  ["inverseMatrix", "inverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LmludmVydCEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _invertInPlace_1(_copy_1(_self));
  }, ["self"]),
], [
  ["invertInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjLCBkLCBlLCBmLCBnLCBoLCBpXSA9IHNlbGYuZWxlbWVudHM7CgkJc2VsZi5lbGVtZW50cyA6PSBzZWxmLmRldGVybWluYW50ICogWwoJCQkoZSAqIGkpIC0gKGYgKiBoKSwgKChiICogaSkgLSAoYyAqIGgpKS5uZWdhdGUsIChiICogZikgLSAoYyAqIGUpLAoJCQkoKGQgKiBpKSAtIChmICogZykpLm5lZ2F0ZSwgKGEgKiBpKSAtIChjICogZyksICgoYSAqIGYpIC0gKGMgKiBkKSkubmVnYXRlLAoJCQkoZCAqIGgpIC0gKGUgKiBnKSwgKChhICogaCkubmVnYXRlIC0gKGIgKiBnKSksIChhICogZSkgLSAoYiAqIGQpCgkJXTsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_elements_1(_self), 9n);
    let _a = _at_2(__SplVar4, 1n);
    let _b = _at_2(__SplVar4, 2n);
    let _c = _at_2(__SplVar4, 3n);
    let _d = _at_2(__SplVar4, 4n);
    let _e = _at_2(__SplVar4, 5n);
    let _f = _at_2(__SplVar4, 6n);
    let _g = _at_2(__SplVar4, 7n);
    let _h = _at_2(__SplVar4, 8n);
    let _i = _at_2(__SplVar4, 9n);
    _elementsMutateInPlace_2(
      _self,
      _asterisk_2(_determinant_1(_self), [
        _hyphenMinus_2(_asterisk_2(_e, _i), _asterisk_2(_f, _h)),
        _negate_1(_hyphenMinus_2(_asterisk_2(_b, _i), _asterisk_2(_c, _h))),
        _hyphenMinus_2(_asterisk_2(_b, _f), _asterisk_2(_c, _e)),
        _negate_1(_hyphenMinus_2(_asterisk_2(_d, _i), _asterisk_2(_f, _g))),
        _hyphenMinus_2(_asterisk_2(_a, _i), _asterisk_2(_c, _g)),
        _negate_1(_hyphenMinus_2(_asterisk_2(_a, _f), _asterisk_2(_c, _d))),
        _hyphenMinus_2(_asterisk_2(_d, _h), _asterisk_2(_e, _g)),
        _hyphenMinus_2(_negate_1(_asterisk_2(_a, _h)), _asterisk_2(_b, _g)),
        _hyphenMinus_2(_asterisk_2(_a, _e), _asterisk_2(_b, _d)),
      ]),
    );
    return _self;
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "aMatrix", "aFunction/2"],
  "eyA6c2VsZiA6YU1hdHJpeCA6YUZ1bmN0aW9uLzIgfAoJCWFNYXRyaXguaXNNYXRyaXgzMyAmIHsKCQkJYUZ1bmN0aW9uKHNlbGYuZWxlbWVudHMsIGFNYXRyaXguZWxlbWVudHMpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aMatrix, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aMatrix, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isMatrix33_1(_aMatrix),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(_elements_1(_self), _elements_1(_aMatrix));
      }, []),
    );
  }, ["self", "aMatrix", "aFunction/2"]),
], [
  ["xy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbGVtZW50cyA6PSBbCgkJCTEsIDAsIDAsCgkJCTAsIDEsIDAsCgkJCTAsIDAsIDAKCQldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _elementsMutateInPlace_2(_self, [
      1n,
      0n,
      0n,
      0n,
      1n,
      0n,
      0n,
      0n,
      0n,
    ]);
  }, ["self"]),
], [
  ["xz"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbGVtZW50cyA6PSBbCgkJCTEsIDAsIDAsCgkJCTAsIDAsIDEsCgkJCTAsIDAsIDAKCQldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _elementsMutateInPlace_2(_self, [
      1n,
      0n,
      0n,
      0n,
      0n,
      1n,
      0n,
      0n,
      0n,
    ]);
  }, ["self"]),
], [
  ["yz"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbGVtZW50cyA6PSBbCgkJCTAsIDEsIDAsCgkJCTAsIDAsIDEsCgkJCTAsIDAsIDAKCQldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _elementsMutateInPlace_2(_self, [
      0n,
      1n,
      0n,
      0n,
      0n,
      1n,
      0n,
      0n,
      0n,
    ]);
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "Matrix33", [[
  ["Matrix33"],
  ["self", "b", "c", "d", "e", "f", "g", "h", "i"],
  "eyA6c2VsZiA6YiA6YyA6ZCA6ZSA6ZiA6ZyA6aCA6aSB8CgkJTWF0cml4MzNbc2VsZiwgYiwgYywgZCwgZSwgZiwgZywgaCwgaV0KCX0=",
  sl.annotateFunction(function (_self, _b, _c, _d, _e, _f, _g, _h, _i) {
    /* Statements */
    return _Matrix33_1([_self, _b, _c, _d, _e, _f, _g, _h, _i]);
  }, ["self", "b", "c", "d", "e", "f", "g", "h", "i"]),
]]);
_declareMethodList_3(["List"], "Matrix33", [[
  ["Matrix33"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6eCB8CgkJCSh4LnNpemUgIT0gOSkuaWYgewoJCQkJeC5lcnJvcignTWF0cml4MzM6IG5vdCA5LWVsZW1lbnQgYXJyYXknKQoJCQl9IHsKCQkJCW5ld01hdHJpeDMzKCkuaW5pdGlhbGl6ZVNsb3RzKHgpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _if_3(
          _exclamationMarkEqualsSign_2(_size_1(_x), 9n),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_x, "Matrix33: not 9-element array");
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _initializeSlots_2(_newMatrix33_0(), _x);
          }, []),
        );
      }, ["x"]),
    );
  }, ["self"]),
]]);
