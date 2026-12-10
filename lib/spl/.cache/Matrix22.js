/*  Requires: PlanarCoordinates  */

_declareType_6("Matrix22", false, "Matrix22", ["@Object", "@Equal"], [
  "a",
  "b",
  "c",
  "d",
], null);
_declareMethodList_3(["Matrix22"], "Matrix22", [[
  ["applyTo"],
  ["self", "vector"],
  "eyA6c2VsZiA6dmVjdG9yIHwKCQlQbGFuYXJDb29yZGluYXRlcygKCQkJKHNlbGYuYSAqIHZlY3Rvci54KSArIChzZWxmLmIgKiB2ZWN0b3IueSksCgkJCShzZWxmLmMgKiB2ZWN0b3IueCkgKyAoc2VsZi5kICogdmVjdG9yLnkpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _vector) {
    /* Statements */
    return _PlanarCoordinates_2(
      _plusSign_2(
        _asterisk_2(_a_1(_self), _x_1(_vector)),
        _asterisk_2(_b_1(_self), _y_1(_vector)),
      ),
      _plusSign_2(
        _asterisk_2(_c_1(_self), _x_1(_vector)),
        _asterisk_2(_d_1(_self), _y_1(_vector)),
      ),
    );
  }, ["self", "vector"]),
], [
  ["components"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuYSwgc2VsZi5iLCBzZWxmLmMsIHNlbGYuZF0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_a_1(_self), _b_1(_self), _c_1(_self), _d_1(_self)];
  }, ["self"]),
], [
  ["determinant"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYSAqIHNlbGYuZCkgLSAoc2VsZi5iICogc2VsZi5jKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(
      _asterisk_2(_a_1(_self), _d_1(_self)),
      _asterisk_2(_b_1(_self), _c_1(_self)),
    );
  }, ["self"]),
], [
  ["identityInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbml0aWFsaXplU2xvdHMoCgkJCTEsIDAsCgkJCTAsIDEKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_5(_self, 1n, 0n, 0n, 1n);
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
  "eyA6c2VsZiB8CgkJbGV0IG0gPSAxIC8gc2VsZi5kZXRlcm1pbmFudDsKCQlzZWxmLmluaXRpYWxpemVTbG90cygKCQkJc2VsZi5kICogbSwgc2VsZi5iLm5lZ2F0ZSAqIG0sCgkJCXNlbGYuYy5uZWdhdGUgKiBtLCBzZWxmLmEgKiBtCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _solidus_2(1n, _determinant_1(_self));
    return _initializeSlots_5(
      _self,
      _asterisk_2(_d_1(_self), _m),
      _asterisk_2(_negate_1(_b_1(_self)), _m),
      _asterisk_2(_negate_1(_c_1(_self)), _m),
      _asterisk_2(_a_1(_self), _m),
    );
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "aMatrix", "aFunction/2"],
  "eyA6c2VsZiA6YU1hdHJpeCA6YUZ1bmN0aW9uLzIgfAoJCWFNYXRyaXguaXNNYXRyaXgyMiAmIHsKCQkJYUZ1bmN0aW9uKHNlbGYuYSwgYU1hdHJpeC5hKSAmIHsKCQkJCWFGdW5jdGlvbihzZWxmLmIsIGFNYXRyaXguYikgJiB7CgkJCQkJYUZ1bmN0aW9uKHNlbGYuYywgYU1hdHJpeC5jKSAmIHsKCQkJCQkJYUZ1bmN0aW9uKHNlbGYuZCwgYU1hdHJpeC5kKQoJCQkJCX0KCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aMatrix, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aMatrix, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isMatrix22_1(_aMatrix),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _aFunction_2(_a_1(_self), _a_1(_aMatrix)),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _aFunction_2(_b_1(_self), _b_1(_aMatrix)),
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _aFunction_2(_c_1(_self), _c_1(_aMatrix)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _aFunction_2(_d_1(_self), _d_1(_aMatrix));
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "aMatrix", "aFunction/2"]),
], [
  ["rotationInPlace"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5pbml0aWFsaXplU2xvdHMoCgkJCW4uY29zLCBuLnNpbiwKCQkJbi5zaW4ubmVnYXRlLCBuLmNvcwoJCSkKCX0=",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _initializeSlots_5(
      _self,
      _cos_1(_n),
      _sin_1(_n),
      _negate_1(_sin_1(_n)),
      _cos_1(_n),
    );
  }, ["self", "n"]),
], [
  ["transpose"],
  ["self"],
  "eyA6c2VsZiB8CgkJTWF0cml4MjIoc2VsZi5hLCBzZWxmLmMsIHNlbGYuYiwgc2VsZi5kKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Matrix22_4(_a_1(_self), _c_1(_self), _b_1(_self), _d_1(_self));
  }, ["self"]),
], [
  ["transposeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGIgPSBzZWxmLmI7CgkJbGV0IGMgPSBzZWxmLmM7CgkJc2VsZi5iIDo9IGM7CgkJc2VsZi5jIDo9IGIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _b = _b_1(_self);
    let _c = _c_1(_self);
    _bMutateInPlace_2(_self, _c);
    return _cMutateInPlace_2(_self, _b);
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "Matrix22", [[
  ["Matrix22"],
  [],
  "ewoJCW5ld01hdHJpeDIyKCkKCX0=",
  sl.annotateFunction(function () {
    /* Statements */
    return _newMatrix22_0();
  }, []),
]]);
_declareMethodList_3(["@Number"], "Matrix22", [[
  ["Matrix22"],
  ["a", "b", "c", "d"],
  "eyA6YSA6YiA6YyA6ZCB8CgkJbmV3TWF0cml4MjIoKS5pbml0aWFsaXplU2xvdHMoYSwgYiwgYywgZCkKCX0=",
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Statements */
    return _initializeSlots_5(_newMatrix22_0(), _a, _b, _c, _d);
  }, ["a", "b", "c", "d"]),
]]);
_declareMethodList_3(["List"], "Matrix22", [[
  ["Matrix22"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjLCBkXSA9IHNlbGY7CgkJTWF0cml4MjIoYSwgYiwgYywgZCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_self, 4n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    let _d = _at_2(__SplVar1, 4n);
    return _Matrix22_4(_a, _b, _c, _d);
  }, ["self"]),
]]);
