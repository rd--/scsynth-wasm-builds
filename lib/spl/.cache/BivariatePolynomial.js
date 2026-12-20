_declareType_6(
  "BivariatePolynomial",
  false,
  "BivariatePolynomial",
  ["@Object", "@Copy", "@Store", "@Equal"],
  ["coefficientMatrix"],
  "List",
);
_declareMethodList_3(["BivariatePolynomial"], "BivariatePolynomial", [[
  ["binaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLmNvZWZmaWNpZW50TWF0cml4OwoJCXsgOnggOnkgfAoJCQltLmV2YWx1YXRlQml2YXJpYXRlUG9seW5vbWlhbCh4LCB5KQoJCX0KCX0=",
  function (_self) {
    let _m = _coefficientMatrix_1(_self);
    return function (_x, _y) {
      return _evaluateBivariatePolynomial_3(_m, _x, _y);
    };
  },
], [
  ["degree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2VmZmljaWVudE1hdHJpeC5zaGFwZSAtIDFMCgl9",
  function (_self) {
    return _hyphenMinus_2(_shape_1(_coefficientMatrix_1(_self)), 1n);
  },
], [
  ["evaluate"],
  ["self", "x", "y"],
  "eyA6c2VsZiA6eCA6eSB8CgkJc2VsZi5jb2VmZmljaWVudE1hdHJpeC5ldmFsdWF0ZUJpdmFyaWF0ZVBvbHlub21pYWwoeCwgeSkKCX0=",
  function (_self, _x, _y) {
    return _evaluateBivariatePolynomial_3(_coefficientMatrix_1(_self), _x, _y);
  },
], [
  ["isEqualBy"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCW9wZXJhbmQuaXNCaXZhcmlhdGVQb2x5bm9taWFsICYgewoJCQlhRnVuY3Rpb24oc2VsZi5jb2VmZmljaWVudE1hdHJpeCwgb3BlcmFuZC5jb2VmZmljaWVudE1hdHJpeCkKCQl9Cgl9",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    return _ampersand_2(_isBivariatePolynomial_1(_operand), function () {
      return _aFunction_2(
        _coefficientMatrix_1(_self),
        _coefficientMatrix_1(_operand),
      );
    });
  },
], [
  ["isZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2VmZmljaWVudE1hdHJpeC5pc0VtcHR5Cgl9",
  function (_self) {
    return _isEmpty_1(_coefficientMatrix_1(_self));
  },
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2VmZmljaWVudE1hdHJpeCA6PSBzZWxmLmNvZWZmaWNpZW50TWF0cml4LmRlZXBDb3B5Cgl9",
  function (_self) {
    return _coefficientMatrixMutateInPlace_2(
      _self,
      _deepCopy_1(_coefficientMatrix_1(_self)),
    );
  },
]]);
_declareMethodList_3(["List"], "BivariatePolynomial", [[
  ["BivariatePolynomial"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQml2YXJpYXRlUG9seW5vbWlhbChzZWxmKQoJfQ==",
  function (_self) {
    return _uncheckedBivariatePolynomial_1(_self);
  },
], [
  ["evaluateBivariatePolynomial"],
  ["coefficientMatrix", "x", "y"],
  "eyA6Y29lZmZpY2llbnRNYXRyaXggOnggOnkgfAoJCWNvZWZmaWNpZW50TWF0cml4LmlmRW1wdHkgewoJCQkwTAoJCX0gewoJCQlsZXQgW20sIG5dID0gY29lZmZpY2llbnRNYXRyaXguc2hhcGU7CgkJCWxldCBhbnN3ZXIgPSBuaWw7CgkJCTFMLnRvRG8obSkgeyA6aSB8CgkJCQlsZXQgciA9IGNvZWZmaWNpZW50TWF0cml4W2ldOwoJCQkJMUwudG9EbyhuKSB7IDpqIHwKCQkJCQlsZXQgYSA9IHJbal07CgkJCQkJYS5pc1plcm8uaWZGYWxzZSB7CgkJCQkJCWxldCBwID0gaSAtIDFMOwoJCQkJCQlsZXQgcSA9IGogLSAxTDsKCQkJCQkJbGV0IHIgPSBbCgkJCQkJCQl7IHAgPSAwTCAmIHsgcSA9IDBMIH0gfSAtPiB7IGEgfSwKCQkJCQkJCXsgcCA9IDBMIH0gLT4geyBhICogKHkgXiBxKSB9LAoJCQkJCQkJeyBxID0gMEwgfSAtPiB7IGEgKiAoeCBeIHApIH0sCgkJCQkJCQl7IHRydWUgfSAtPiB7IGEgKiAoeCBeIHApICogKHkgXiBxKSB9CgkJCQkJCV0ud2hpY2g7CgkJCQkJCWFuc3dlciA6PSBhbnN3ZXIuaWZOaWwgeyByIH0geyBhbnN3ZXIgKyByIH0KCQkJCQl9CgkJCQl9CgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_coefficientMatrix, _x, _y) {
    return _ifEmpty_3(_coefficientMatrix, function () {
      return 0n;
    }, function () {
      let __SplVar1 = _assertIsOfSize_2(_shape_1(_coefficientMatrix), 2n);
      let _m = _at_2(__SplVar1, 1n);
      let _n = _at_2(__SplVar1, 2n);
      let _answer = null;
      _toDo_3(1n, _m, function (_i) {
        let _r = _at_2(_coefficientMatrix, _i);
        return _toDo_3(1n, _n, function (_j) {
          let _a = _at_2(_r, _j);
          return _ifFalse_2(_isZero_1(_a), function () {
            let _p = _hyphenMinus_2(_i, 1n);
            let _q = _hyphenMinus_2(_j, 1n);
            let _r = _which_1([
              _hyphenMinusGreaterThanSign_2(function () {
                return _ampersand_2(_equalsSign_2(_p, 0n), function () {
                  return _equalsSign_2(_q, 0n);
                });
              }, function () {
                return _a;
              }),
              _hyphenMinusGreaterThanSign_2(function () {
                return _equalsSign_2(_p, 0n);
              }, function () {
                return _asterisk_2(_a, _circumflexAccent_2(_y, _q));
              }),
              _hyphenMinusGreaterThanSign_2(function () {
                return _equalsSign_2(_q, 0n);
              }, function () {
                return _asterisk_2(_a, _circumflexAccent_2(_x, _p));
              }),
              _hyphenMinusGreaterThanSign_2(function () {
                return true;
              }, function () {
                return _asterisk_2(
                  _asterisk_2(_a, _circumflexAccent_2(_x, _p)),
                  _circumflexAccent_2(_y, _q),
                );
              }),
            ]);
            return _answer = _ifNil_3(_answer, function () {
              return _r;
            }, function () {
              return _plusSign_2(_answer, _r);
            });
          });
        });
      });
      return _answer;
    });
  },
]]);
