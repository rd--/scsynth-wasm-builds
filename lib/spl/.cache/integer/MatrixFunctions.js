_declareMethodList_3(["List"], "MatrixFunctions", [[
  ["adjugate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnZlcnNlTWF0cml4ICogc2VsZi5kZXRlcm1pbmFudAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_inverseMatrix_1(_self), _determinant_1(_self));
  }, ["self"]),
], [
  ["antiTranspose"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJbGV0IGFuc3dlciA9IFtdOwoJCW4uZG93blRvRG8oMSkgeyA6aSB8CgkJCWxldCByb3cgPSBbXTsKCQkJbS5kb3duVG9EbygxKSB7IDpqIHwKCQkJCXJvdy5hZGQhKHNlbGZbal1baV0pCgkJCX07CgkJCWFuc3dlci5hZGQhKHJvdykKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    let _answer = [];
    _downToDo_3(
      _n,
      1n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _row = [];
        _downToDo_3(
          _m,
          1n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _addInPlace_2(_row, _at_2(_at_2(_self, _j), _i));
          }, ["j"]),
        );
        return _addInPlace_2(_answer, _row);
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["arrayRules"],
  ["self", "zero"],
  "eyA6c2VsZiA6emVybyB8CgkJbGV0IHNoYXBlID0gc2VsZi5zaGFwZTsKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi53aXRoRGVlcEluZGV4RG8geyA6ZWFjaCA6aW5kZXggfAoJCQkoZWFjaCA9IHplcm8pLmlmRmFsc2UgewoJCQkJYW5zd2VyLmFkZCEoaW5kZXggLT4gZWFjaCkKCQkJfQoJCX07CgkJKHNlbGYuYXRQYXRoKHNoYXBlKSA9IHplcm8pLmlmVHJ1ZSB7CgkJCWFuc3dlci5hZGQhKHNoYXBlIC0+IHplcm8pCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _zero) {
    /* Statements */
    let _shape = _shape_1(_self);
    let _answer = [];
    _withDeepIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _ifFalse_2(
          _equalsSign_2(_each, _zero),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(
              _answer,
              _hyphenMinusGreaterThanSign_2(_index, _each),
            );
          }, []),
        );
      }, ["each", "index"]),
    );
    _ifTrue_2(
      _equalsSign_2(_atPath_2(_self, _shape), _zero),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _hyphenMinusGreaterThanSign_2(_shape, _zero),
        );
      }, []),
    );
    return _answer;
  }, ["self", "zero"]),
], [
  ["bareissAlgorithm"],
  ["m"],
  "eyA6bSB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCWxldCBuID0gbS5zaXplOwoJCQlsZXQgc2lnbiA9IDFMOwoJCQlsZXQgcHJldiA9IDFMOwoJCQkxLnRvRG8obikgeyA6aSB8CgkJCQkobVtpXVtpXSA9IDBMKS5pZlRydWUgewoJCQkJCWxldCBzd2FwVG8gPSBuaWw7CgkJCQkJKGkgKyAxKS50b0RvKG4pIHsgOmogfAoJCQkJCQkobVtqXVtpXSAhPSAwTCkuaWZUcnVlIHsKCQkJCQkJCXN3YXBUbyA6PSBqCgkJCQkJCX0KCQkJCQl9OwoJCQkJCXN3YXBUby5pZk5pbCB7CgkJCQkJCTBMLnJldHVybgoJCQkJCX0gewoJCQkJCQltLnN3YXBSb3dzKGksIHN3YXBUbyk7CgkJCQkJCXNpZ24gOj0gc2lnbiAqIC0xTAoJCQkJCX0KCQkJCX07CgkJCQkoaSArIDEpLnRvRG8obikgeyA6aiB8CgkJCQkJKGkgKyAxKS50b0RvKG4pIHsgOmsgfAoJCQkJCQltW2pdW2tdIDo9ICgobVtqXVtrXSAqIG1baV1baV0pIC0gKG1bal1baV0gKiBtW2ldW2tdKSkgLy8gcHJldgoJCQkJCX0KCQkJCX07CgkJCQlwcmV2IDo9IG1baV1baV0KCQkJfTsKCQkJc2lnbiAqIG1bbl1bbl0KCQl9Cgl9",
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _n = _size_1(_m);
      let _sign = 1n;
      let _prev = 1n;
      _toDo_3(
        1n,
        _n,
        sl.annotateFunction(function (_i) {
          /* Statements */
          _ifTrue_2(
            _equalsSign_2(_at_2(_at_2(_m, _i), _i), 0n),
            sl.annotateFunction(function () {
              /* Statements */
              let _swapTo = null;
              _toDo_3(
                _plusSign_2(_i, 1n),
                _n,
                sl.annotateFunction(function (_j) {
                  /* Statements */
                  return _ifTrue_2(
                    _exclamationMarkEqualsSign_2(_at_2(_at_2(_m, _j), _i), 0n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _swapTo = _j;
                    }, []),
                  );
                }, ["j"]),
              );
              return _ifNil_3(
                _swapTo,
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(0n);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  _swapRows_3(_m, _i, _swapTo);
                  return _sign = _asterisk_2(_sign, -1n);
                }, []),
              );
            }, []),
          );
          _toDo_3(
            _plusSign_2(_i, 1n),
            _n,
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _toDo_3(
                _plusSign_2(_i, 1n),
                _n,
                sl.annotateFunction(function (_k) {
                  /* Statements */
                  return _putInPlace_3(
                    _at_2(_m, _j),
                    _k,
                    _solidusSolidus_2(
                      _hyphenMinus_2(
                        _asterisk_2(
                          _at_2(_at_2(_m, _j), _k),
                          _at_2(_at_2(_m, _i), _i),
                        ),
                        _asterisk_2(
                          _at_2(_at_2(_m, _j), _i),
                          _at_2(_at_2(_m, _i), _k),
                        ),
                      ),
                      _prev,
                    ),
                  );
                }, ["k"]),
              );
            }, ["j"]),
          );
          return _prev = _at_2(_at_2(_m, _i), _i);
        }, ["i"]),
      );
      return _asterisk_2(_sign, _at_2(_at_2(_m, _n), _n));
    }, ["return/1"]));
  }, ["m"]),
], [
  ["cauchyMatrix"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJeyA6aSA6aiB8CgkJCSh4W2ldICsgeVtqXSkgXiAtMQoJCX0udGFibGUoCgkJCTEudG8oeC5zaXplKSwKCQkJMS50byh5LnNpemUpCgkJKQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _circumflexAccent_2(
          _plusSign_2(_at_2(_x, _i), _at_2(_y, _j)),
          -1n,
        );
      }, ["i", "j"]),
      _to_2(1n, _size_1(_x)),
      _to_2(1n, _size_1(_y)),
    );
  }, ["x", "y"]),
], [
  ["choleskyBanachiewiczAlgorithm"],
  ["a"],
  "eyA6YSB8CgkJbGV0IFttLCBuXSA9IGEuc2hhcGU7CgkJbGV0IGwgPSBbbSwgbl0uemVyb01hdHJpeDsKCQkxLnRvRG8obSkgeyA6aSB8CgkJCTEudG9EbyhpKSB7IDprIHwKCQkJCWxldCBzdW0gPSAwOwoJCQkJMS50b0RvKGspIHsgOmogfAoJCQkJCXN1bSA6PSBzdW0gKyAobFtpXVtqXSAqIGxba11bal0pCgkJCQl9OwoJCQkJbFtpXVtrXSA6PSAoaSA9IGspLmlmIHsKCQkJCQkoYVtpXVtpXSAtIHN1bSkuc3FydAoJCQkJfSB7CgkJCQkJMSAvIGxba11ba10gKiAoYVtpXVtrXSAtIHN1bSkKCQkJCX0KCQkJfQoJCX07CgkJbAoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_shape_1(_a), 2n);
    let _m = _at_2(__SplVar2, 1n);
    let _n = _at_2(__SplVar2, 2n);
    let _l = _zeroMatrix_1([_m, _n]);
    _toDo_3(
      1n,
      _m,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          1n,
          _i,
          sl.annotateFunction(function (_k) {
            /* Statements */
            let _sum = 0n;
            _toDo_3(
              1n,
              _k,
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _sum = _plusSign_2(
                  _sum,
                  _asterisk_2(
                    _at_2(_at_2(_l, _i), _j),
                    _at_2(_at_2(_l, _k), _j),
                  ),
                );
              }, ["j"]),
            );
            return _putInPlace_3(
              _at_2(_l, _i),
              _k,
              _if_3(
                _equalsSign_2(_i, _k),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _sqrt_1(
                    _hyphenMinus_2(_at_2(_at_2(_a, _i), _i), _sum),
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _asterisk_2(
                    _solidus_2(1n, _at_2(_at_2(_l, _k), _k)),
                    _hyphenMinus_2(_at_2(_at_2(_a, _i), _k), _sum),
                  );
                }, []),
              ),
            );
          }, ["k"]),
        );
      }, ["i"]),
    );
    return _l;
  }, ["a"]),
], [
  ["choleskyDecomposition"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaG9sZXNreUJhbmFjaGlld2ljekFsZ29yaXRobQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _choleskyBanachiewiczAlgorithm_1(_self);
  }, ["self"]),
], [
  ["columnBinaryMatrix"],
  ["self"],
  "eyA6c2VsZiBJbnRlZ2VyVmVjdG9yIHwKCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQlsZXQgYyA9IFsxTCAuLiBrXS5jb2xsZWN0IHsgOmkgfAoJCQlbc2VsZltpXSwgaV0gLT4gMUwKCQl9OwoJCVNwYXJzZUFycmF5KGMsIFtrLCBrXSwgMEwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _IntegerVector_1(_self);
    let _k = _size_1(_self);
    let _c = _collect_2(
      _listRange_2(1n, _k),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _hyphenMinusGreaterThanSign_2([_at_2(_self, _i), _i], 1n);
      }, ["i"]),
    );
    return _SparseArray_3(_c, [_k, _k], 0n);
  }, ["self"]),
], [
  ["conjugateGradientMethod"],
  ["a", "b", "x", "epsilon", "n"],
  "eyA6YSA6YiA6eCA6ZXBzaWxvbiA6biB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCWxldCByID0gYiAtIGEuZG90KHgpOwoJCQlsZXQgcCA9IHIuY29weTsKCQkJMS50b0RvKG4pIHsgOmkgfAoJCQkJbGV0IGFwID0gYS5kb3QocCk7CgkJCQlsZXQgYWxwaGEgPSBwLmRvdChyKSAvIHAuZG90KGFwKTsKCQkJCXggOj0geCArIChhbHBoYSAqIHApOwoJCQkJciA6PSBiIC0gYS5kb3QoeCk7CgkJCQkoKHIgXiAyKS5zdW0uc3FydCA8IGVwc2lsb24pLmlmIHsKCQkJCQl4LnJldHVybgoJCQkJfSB7CgkJCQkJbGV0IGJldGEgPSByLmRvdChhcCkubmVnYXRlIC8gcC5kb3QoYXApOwoJCQkJCXAgOj0gciArIChiZXRhICogcCkKCQkJCX0KCQkJfTsKCQkJeAoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b, _x, _epsilon, _n) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _r = _hyphenMinus_2(_b, _dot_2(_a, _x));
      let _p = _copy_1(_r);
      _toDo_3(
        1n,
        _n,
        sl.annotateFunction(function (_i) {
          /* Statements */
          let _ap = _dot_2(_a, _p);
          let _alpha = _solidus_2(_dot_2(_p, _r), _dot_2(_p, _ap));
          _x = _plusSign_2(_x, _asterisk_2(_alpha, _p));
          _r = _hyphenMinus_2(_b, _dot_2(_a, _x));
          return _if_3(
            _lessThanSign_2(
              _sqrt_1(_sum_1(_circumflexAccent_2(_r, 2n))),
              _epsilon,
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_x);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              let _beta = _solidus_2(
                _negate_1(_dot_2(_r, _ap)),
                _dot_2(_p, _ap),
              );
              return _p = _plusSign_2(_r, _asterisk_2(_beta, _p));
            }, []),
          );
        }, ["i"]),
      );
      return _x;
    }, ["return/1"]));
  }, ["a", "b", "x", "epsilon", "n"]),
], [
  ["conjugateTranspose"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmFuc3Bvc2UuY29uanVnYXRlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _conjugate_1(_transpose_1(_self));
  }, ["self"]),
], [
  ["cramersRule"],
  ["m", "d"],
  "eyA6bSA6ZCB8CgkJbGV0IGsgPSBtLnNpemU7CgkJbGV0IGRpdmlzb3IgPSBtLmRldGVybWluYW50OwoJCWxldCBudW1lcmF0b3JzID0geyBtLmRlZXBDb3B5IH0gISBrOwoJCTFMLnRvRG8oaykgeyA6aSB8CgkJCTFMLnRvRG8oaykgeyA6aiB8CgkJCQludW1lcmF0b3JzW2ldW2pdW2ldIDo9IGRbal0KCQkJfQoJCX07CgkJMUwudG8oaykuY29sbGVjdCB7IDppIHwKCQkJbnVtZXJhdG9yc1tpXS5kZXRlcm1pbmFudCAvIGRpdmlzb3IKCQl9Cgl9",
  sl.annotateFunction(function (_m, _d) {
    /* Statements */
    let _k = _size_1(_m);
    let _divisor = _determinant_1(_m);
    let _numerators = _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _deepCopy_1(_m);
      }, []),
      _k,
    );
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _putInPlace_3(
              _at_2(_at_2(_numerators, _i), _j),
              _i,
              _at_2(_d, _j),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _collect_2(
      _to_2(1n, _k),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _solidus_2(_determinant_1(_at_2(_numerators, _i)), _divisor);
      }, ["i"]),
    );
  }, ["m", "d"]),
], [
  ["crossCovarianceMatrix"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IFtuLCBwXSA9IGEuc2hhcGU7CgkJbGV0IFttLCBxXSA9IGIuc2hhcGU7CgkJbGV0IGwgPSBMaXN0KG4sIDEpOwoJCXsgbiA9IG0gfS5hc3NlcnQ7CgkJKDEgLyAobiAtIDEpKSAqIChhIC0gKCoub3V0ZXIobCwgYS5tZWFuKSkpLnRyYW5zcG9zZS5kb3QoKGEgLSAoKi5vdXRlcihsLCBhLm1lYW4pKSkuY29uanVnYXRlKQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_shape_1(_a), 2n);
    let _n = _at_2(__SplVar3, 1n);
    let _p = _at_2(__SplVar3, 2n);
    let __SplVar4 = _assertIsOfSize_2(_shape_1(_b), 2n);
    let _m = _at_2(__SplVar4, 1n);
    let _q = _at_2(__SplVar4, 2n);
    let _l = _List_2(_n, 1n);
    _assert_1(sl.annotateFunction(function () {
      /* Statements */
      return _equalsSign_2(_n, _m);
    }, []));
    return _asterisk_2(
      _solidus_2(1n, _hyphenMinus_2(_n, 1n)),
      _dot_2(
        _transpose_1(
          _hyphenMinus_2(_a, _outer_3(_asterisk_2, _l, _mean_1(_a))),
        ),
        _conjugate_1(
          _hyphenMinus_2(_a, _outer_3(_asterisk_2, _l, _mean_1(_a))),
        ),
      ),
    );
  }, ["a", "b"]),
], [
  ["determinant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZU1hdHJpeC5pZiB7CgkJCWxldCBzaXplID0gc2VsZi5zaXplOwoJCQlsZXQgYSA9IHNlbGY7CgkJCShzaXplID0gMkwpLmlmIHsKCQkJCShhWzFdWzFdICogYVsyXVsyXSkgLSAoYVsxXVsyXSAqIGFbMl1bMV0pCgkJCX0gewoJCQkJKHNpemUgPSAzTCkuaWYgewoJCQkJCShhWzFdWzFdICogYVsyXVsyXSAqIGFbM11bM10pICsKCQkJCQkoYVsxXVsyXSAqIGFbMl1bM10gKiBhWzNdWzFdKSArCgkJCQkJKGFbMV1bM10gKiBhWzJdWzFdICogYVszXVsyXSkgLQoJCQkJCShhWzFdWzNdICogYVsyXVsyXSAqIGFbM11bMV0pIC0KCQkJCQkoYVsxXVsyXSAqIGFbMl1bMV0gKiBhWzNdWzNdKSAtCgkJCQkJKGFbMV1bMV0gKiBhWzJdWzNdICogYVszXVsyXSkKCQkJCX0gewoJCQkJCWxldCBhbnN3ZXIgPSAwTDsKCQkJCQlzaXplLmlvdGEucGxhaW5DaGFuZ2VzRG8geyA6cCB8CgkJCQkJCWxldCBzaWduID0gcC5wZXJtdXRhdGlvblN5bWJvbDsKCQkJCQkJbGV0IGVudHJpZXMgPSBwLndpdGhJbmRleENvbGxlY3QgeyA6aSA6aiB8CgkJCQkJCQlhW2ldW2pdCgkJCQkJCX07CgkJCQkJCWFuc3dlciA6PSBhbnN3ZXIgKyAoZW50cmllcy5wcm9kdWN0ICogc2lnbikKCQkJCQl9OwoJCQkJCWFuc3dlcgoJCQkJfQoJCQl9CgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0xpc3Q+PmRldGVybWluYW50OiBub3QgZGVmaW5lZCBhdCBub24tc3F1YXJlIG1hdHJpY2VzJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSquareMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _size = _size_1(_self);
        let _a = _self;
        return _if_3(
          _equalsSign_2(_size, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(
              _asterisk_2(_at_2(_at_2(_a, 1n), 1n), _at_2(_at_2(_a, 2n), 2n)),
              _asterisk_2(_at_2(_at_2(_a, 1n), 2n), _at_2(_at_2(_a, 2n), 1n)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_size, 3n),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(
                  _hyphenMinus_2(
                    _hyphenMinus_2(
                      _plusSign_2(
                        _plusSign_2(
                          _asterisk_2(
                            _asterisk_2(
                              _at_2(_at_2(_a, 1n), 1n),
                              _at_2(_at_2(_a, 2n), 2n),
                            ),
                            _at_2(_at_2(_a, 3n), 3n),
                          ),
                          _asterisk_2(
                            _asterisk_2(
                              _at_2(_at_2(_a, 1n), 2n),
                              _at_2(_at_2(_a, 2n), 3n),
                            ),
                            _at_2(_at_2(_a, 3n), 1n),
                          ),
                        ),
                        _asterisk_2(
                          _asterisk_2(
                            _at_2(_at_2(_a, 1n), 3n),
                            _at_2(_at_2(_a, 2n), 1n),
                          ),
                          _at_2(_at_2(_a, 3n), 2n),
                        ),
                      ),
                      _asterisk_2(
                        _asterisk_2(
                          _at_2(_at_2(_a, 1n), 3n),
                          _at_2(_at_2(_a, 2n), 2n),
                        ),
                        _at_2(_at_2(_a, 3n), 1n),
                      ),
                    ),
                    _asterisk_2(
                      _asterisk_2(
                        _at_2(_at_2(_a, 1n), 2n),
                        _at_2(_at_2(_a, 2n), 1n),
                      ),
                      _at_2(_at_2(_a, 3n), 3n),
                    ),
                  ),
                  _asterisk_2(
                    _asterisk_2(
                      _at_2(_at_2(_a, 1n), 1n),
                      _at_2(_at_2(_a, 2n), 3n),
                    ),
                    _at_2(_at_2(_a, 3n), 2n),
                  ),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _answer = 0n;
                _plainChangesDo_2(
                  _iota_1(_size),
                  sl.annotateFunction(function (_p) {
                    /* Statements */
                    let _sign = _permutationSymbol_1(_p);
                    let _entries = _withIndexCollect_2(
                      _p,
                      sl.annotateFunction(function (_i, _j) {
                        /* Statements */
                        return _at_2(_at_2(_a, _i), _j);
                      }, ["i", "j"]),
                    );
                    return _answer = _plusSign_2(
                      _answer,
                      _asterisk_2(_product_1(_entries), _sign),
                    );
                  }, ["p"]),
                );
                return _answer;
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "List>>determinant: not defined at non-square matrices",
        );
      }, []),
    );
  }, ["self"]),
], [
  ["dot"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCSouaW5uZXIoc2VsZiwgYUxpc3QsICspCgl9",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _inner_4(_asterisk_2, _self, _aList, _plusSign_2);
  }, ["self", "aList"]),
], [
  ["drawdownMatrix"],
  ["m1", "m2", "m3"],
  "eyA6bTEgOm0yIDptMyB8CgkJbTEuaXNWZWN0b3IuaWZUcnVlIHsKCQkJbTEgOj0gbTEuaW50ZWdlclNlcXVlbmNlTWF0cml4KCdSb3dSZXZlcnNlJykKCQl9OwoJCW0zLmlzVmVjdG9yLmlmVHJ1ZSB7CgkJCW0zIDo9IG0zLmludGVnZXJTZXF1ZW5jZU1hdHJpeCgnQ29sdW1uJykKCQl9OwoJCW0zLmRvdChtMi50cmFuc3Bvc2UpLmRvdChtMSkKCX0=",
  sl.annotateFunction(function (_m1, _m2, _m3) {
    /* Statements */
    _ifTrue_2(
      _isVector_1(_m1),
      sl.annotateFunction(function () {
        /* Statements */
        return _m1 = _integerSequenceMatrix_2(_m1, "RowReverse");
      }, []),
    );
    _ifTrue_2(
      _isVector_1(_m3),
      sl.annotateFunction(function () {
        /* Statements */
        return _m3 = _integerSequenceMatrix_2(_m3, "Column");
      }, []),
    );
    return _dot_2(_dot_2(_m3, _transpose_1(_m2)), _m1);
  }, ["m1", "m2", "m3"]),
], [
  ["eigenvalues"],
  ["m", "epsilon", "n"],
  "eyA6bSA6ZXBzaWxvbiA6biB8CgkJbGV0IHggPSBtLmRlZXBDb3B5OwoJCWxldCBpID0gMEw7CgkJewoJCQl4LmlzVXBwZXJUcmlhbmd1bGFyTWF0cml4Lm5vdCAmIHsKCQkJCWkgPCBuCgkJCX0KCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBbcSwgcl0gPSB4LnFyRGVjb21wb3NpdGlvbjsKCQkJeCA6PSByLmRvdChxKTsKCQkJaSA6PSBpICsgMUwKCQl9OwoJCXguZGlhZ29uYWwKCX0=",
  sl.annotateFunction(function (_m, _epsilon, _n) {
    /* Statements */
    let _x = _deepCopy_1(_m);
    let _i = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _not_1(_isUpperTriangularMatrix_1(_x)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_i, _n);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar5 = _assertIsOfSize_2(_qrDecomposition_1(_x), 2n);
        let _q = _at_2(__SplVar5, 1n);
        let _r = _at_2(__SplVar5, 2n);
        _x = _dot_2(_r, _q);
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _diagonal_1(_x);
  }, ["m", "epsilon", "n"]),
], [
  ["eigenvalues"],
  ["m"],
  "eyA6bSB8CgkJbS5laWdlbnZhbHVlcygxLjBFLTE1LCAxMDBMKQoJfQ==",
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _eigenvalues_3(_m, _times_2(1.0, _power_2(10.0, -15.0)), 100n);
  }, ["m"]),
], [
  ["frobeniusCompanionMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemUgLSAxTDsKCQlsZXQgdyA9IHNlbGYubmVnYXRlIC8gc2VsZi5sYXN0OwoJCXsgOmkgOmogfAoJCQkoaSA9IChqICsgMUwpKS5pZiB7CgkJCQkxTAoJCQl9IHsKCQkJCShqID0gbikuaWYgewoJCQkJCXdbaV0KCQkJCX0gewoJCQkJCTBMCgkJCQl9CgkJCX0KCQl9LnRhYmxlKDFMLnRvKG4pLCAxTC50byhuKSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _hyphenMinus_2(_size_1(_self), 1n);
    let _w = _solidus_2(_negate_1(_self), _last_1(_self));
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_i, _plusSign_2(_j, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_j, _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _at_2(_w, _i);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
            );
          }, []),
        );
      }, ["i", "j"]),
      _to_2(1n, _n),
      _to_2(1n, _n),
    );
  }, ["self"]),
], [
  ["frobeniusInnerProduct"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJLyogUmVhbCA9IGEuaGFkYW1hcmRQcm9kdWN0KGIpLnN1bS5zdW0gKi8KCQlhLnRyYW5zcG9zZS5jb25qdWdhdGUuZG90KGIpLnRyYWNlCgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _trace_1(_dot_2(_conjugate_1(_transpose_1(_a)), _b));
  }, ["a", "b"]),
], [
  ["frobeniusNorm"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXZlbC5jb2xsZWN0KHNxdWFyZS8xKS5zdW0uc3FydAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(_sum_1(_collect_2(_ravel_1(_self), _square_1)));
  }, ["self"]),
], [
  ["gaussJordanInverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJbGV0IGEgPSBbbSwgbSAqIDJdLnplcm9NYXRyaXg7CgkJbGV0IHIgPSBbbSwgbl0uemVyb01hdHJpeDsKCQkobSAhPSBuKS5pZlRydWUgewoJCQlzZWxmLmVycm9yKCdMaXN0Pj5nYXVzc0pvcmRhbkludmVyc2U6IG1hdHJpeCBpcyBub3Qgc3F1YXJlJykKCQl9OwoJCTEudG9EbyhtKSB7IDppIHwKCQkJYVtpXS5yZXBsYWNlRnJvbVRvV2l0aCEoMSwgbSwgc2VsZltpXSk7CgkJCWFbaV1bbSArIGldIDo9IDEKCQl9OwoJCWEucmVkdWNlZFJvd0VjaGVsb25Gb3JtOwoJCTEudG9EbyhuKSB7IDppIHwKCQkJMS50b0RvKG4pIHsgOmogfAoJCQkJKGFbaV1bal0gIT0gKGkgPSBqKS5ib29sZSkuaWYgewoJCQkJCXNlbGYuZXJyb3IoJ0xpc3Q+PmdhdXNzSm9yZGFuSW52ZXJzZTogbWF0cml4IGlzIHNpbmd1bGFyJykKCQkJCX0gewoJCQkJCXJbaV1bal0gOj0gYVtpXVttICsgal0KCQkJCX0KCQkJfQoJCX07CgkJcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar6, 1n);
    let _n = _at_2(__SplVar6, 2n);
    let _a = _zeroMatrix_1([_m, _asterisk_2(_m, 2n)]);
    let _r = _zeroMatrix_1([_m, _n]);
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_m, _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "List>>gaussJordanInverse: matrix is not square",
        );
      }, []),
    );
    _toDo_3(
      1n,
      _m,
      sl.annotateFunction(function (_i) {
        /* Statements */
        _replaceFromToWithInPlace_4(_at_2(_a, _i), 1n, _m, _at_2(_self, _i));
        return _putInPlace_3(_at_2(_a, _i), _plusSign_2(_m, _i), 1n);
      }, ["i"]),
    );
    _reducedRowEchelonForm_1(_a);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          1n,
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _if_3(
              _exclamationMarkEqualsSign_2(
                _at_2(_at_2(_a, _i), _j),
                _boole_1(_equalsSign_2(_i, _j)),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(
                  _self,
                  "List>>gaussJordanInverse: matrix is singular",
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _at_2(_r, _i),
                  _j,
                  _at_2(_at_2(_a, _i), _plusSign_2(_m, _j)),
                );
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _r;
  }, ["self"]),
], [
  ["gaussSeidelMethod"],
  ["a", "b", "x", "epsilon", "maximumIterations"],
  "eyA6YSA6YiA6eCA6ZXBzaWxvbiA6bWF4aW11bUl0ZXJhdGlvbnMgfAoJCWxldCBuID0gYS5zaXplOwoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQltYXhpbXVtSXRlcmF0aW9ucy50aW1lc1JlcGVhdCB7CgkJCQlsZXQgeSA9IHguY29weTsKCQkJCWxldCBwID0gMDsKCQkJCWxldCBxID0gMDsKCQkJCTEudG9EbyhuKSB7IDppIHwKCQkJCQlsZXQgc3VtID0gMDsKCQkJCQkxLnRvRG8obikgeyA6aiB8CgkJCQkJCShqID0gaSkuaWZGYWxzZSB7CgkJCQkJCQlzdW0gOj0gc3VtICsgKGFbaV1bal0gKiB4W2pdKQoJCQkJCQl9CgkJCQkJfTsKCQkJCQl4W2ldIDo9IChiW2ldIC0gc3VtKSAvIGFbaV1baV0KCQkJCX07CgkJCQkxLnRvRG8obikgeyA6aSB8CgkJCQkJcCA6PSBwICsgKHhbaV0gLSB5W2ldKS5hYnM7CgkJCQkJcSA6PSBxICsgeVtpXS5hYnMKCQkJCX07CgkJCQkocSA9IDApLmlmVHJ1ZSB7CgkJCQkJcSA6PSAxCgkJCQl9OwoJCQkJKChwIC8gcSkgPCBlcHNpbG9uKS5pZlRydWUgewoJCQkJCXgucmV0dXJuCgkJCQl9CgkJCX07CgkJCXgKCQl9Cgl9",
  sl.annotateFunction(function (_a, _b, _x, _epsilon, _maximumIterations) {
    /* Statements */
    let _n = _size_1(_a);
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _timesRepeat_2(
        _maximumIterations,
        sl.annotateFunction(function () {
          /* Statements */
          let _y = _copy_1(_x);
          let _p = 0n;
          let _q = 0n;
          _toDo_3(
            1n,
            _n,
            sl.annotateFunction(function (_i) {
              /* Statements */
              let _sum = 0n;
              _toDo_3(
                1n,
                _n,
                sl.annotateFunction(function (_j) {
                  /* Statements */
                  return _ifFalse_2(
                    _equalsSign_2(_j, _i),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _sum = _plusSign_2(
                        _sum,
                        _asterisk_2(_at_2(_at_2(_a, _i), _j), _at_2(_x, _j)),
                      );
                    }, []),
                  );
                }, ["j"]),
              );
              return _putInPlace_3(
                _x,
                _i,
                _solidus_2(
                  _hyphenMinus_2(_at_2(_b, _i), _sum),
                  _at_2(_at_2(_a, _i), _i),
                ),
              );
            }, ["i"]),
          );
          _toDo_3(
            1n,
            _n,
            sl.annotateFunction(function (_i) {
              /* Statements */
              _p = _plusSign_2(
                _p,
                _abs_1(_hyphenMinus_2(_at_2(_x, _i), _at_2(_y, _i))),
              );
              return _q = _plusSign_2(_q, _abs_1(_at_2(_y, _i)));
            }, ["i"]),
          );
          _ifTrue_2(
            _equalsSign_2(_q, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _q = 1n;
            }, []),
          );
          return _ifTrue_2(
            _lessThanSign_2(_solidus_2(_p, _q), _epsilon),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_x);
            }, []),
          );
        }, []),
      );
      return _x;
    }, ["return/1"]));
  }, ["a", "b", "x", "epsilon", "maximumIterations"]),
], [
  ["gaussSeidelMethod"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IHggPSBMaXN0KGEuc2l6ZSwgMCk7CgkJbGV0IGVwc2lsb24gPSAxLjBFLTk7CgkJbGV0IG1heGltdW1JdGVyYXRpb25zID0gMTAwOwoJCWEuZ2F1c3NTZWlkZWxNZXRob2QoYiwgeCwgZXBzaWxvbiwgbWF4aW11bUl0ZXJhdGlvbnMpCgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let _x = _List_2(_size_1(_a), 0n);
    let _epsilon = _times_2(1.0, _power_2(10.0, -9.0));
    let _maximumIterations = 100n;
    return _gaussSeidelMethod_5(_a, _b, _x, _epsilon, _maximumIterations);
  }, ["a", "b"]),
], [
  ["gaussianElimination"],
  ["m", "v"],
  "eyA6bSA6diB8CgkJbGV0IGEgPSBtLmRlZXBDb3B5OwoJCWEud2l0aEluZGV4RG8geyA6ZWFjaCA6aSB8CgkJCWVhY2guYWRkISh2W2ldKQoJCX07CgkJYS5yZWR1Y2VkUm93RWNoZWxvbkZvcm07CgkJYS5jb2xsZWN0KGxhc3QvMSkKCX0=",
  sl.annotateFunction(function (_m, _v) {
    /* Statements */
    let _a = _deepCopy_1(_m);
    _withIndexDo_2(
      _a,
      sl.annotateFunction(function (_each, _i) {
        /* Statements */
        return _addInPlace_2(_each, _at_2(_v, _i));
      }, ["each", "i"]),
    );
    _reducedRowEchelonForm_1(_a);
    return _collect_2(_a, _last_1);
  }, ["m", "v"]),
], [
  ["gramMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kb3Qoc2VsZi50cmFuc3Bvc2UpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dot_2(_self, _transpose_1(_self));
  }, ["self"]),
], [
  ["gramSchmidtProcess"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmRlZXBDb3B5OwoJCWxldCBbbiwgbV0gPSBhLnNoYXBlOwoJCTEudG9EbyhuKSB7IDprIHwKCQkJYVtrXSA6PSBhW2tdLm5vcm1hbGl6ZTsKCQkJKGsgKyAxKS50b0RvKG4pIHsgOmogfAoJCQkJYVtqXSA6PSBhW2pdIC0gKGFbal0uZG90KGFba10pICogYVtrXSkKCQkJfQoJCX07CgkJYQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _deepCopy_1(_self);
    let __SplVar7 = _assertIsOfSize_2(_shape_1(_a), 2n);
    let _n = _at_2(__SplVar7, 1n);
    let _m = _at_2(__SplVar7, 2n);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_k) {
        /* Statements */
        _putInPlace_3(_a, _k, _normalize_1(_at_2(_a, _k)));
        return _toDo_3(
          _plusSign_2(_k, 1n),
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _putInPlace_3(
              _a,
              _j,
              _hyphenMinus_2(
                _at_2(_a, _j),
                _asterisk_2(
                  _dot_2(_at_2(_a, _j), _at_2(_a, _k)),
                  _at_2(_a, _k),
                ),
              ),
            );
          }, ["j"]),
        );
      }, ["k"]),
    );
    return _a;
  }, ["self"]),
], [
  ["hadamardProduct"],
  ["aMatrix", "anotherMatrix"],
  "eyA6YU1hdHJpeCA6YW5vdGhlck1hdHJpeCB8CgkJKGFNYXRyaXguc2hhcGUgPSBhbm90aGVyTWF0cml4LnNoYXBlKS5pZiB7CgkJCWFNYXRyaXggKiBhbm90aGVyTWF0cml4CgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0xpc3Q+PmhhZGFtYXJkUHJvZHVjdDogdW5lcXVhbCBzaGFwZXMnKQoJCX0KCX0=",
  sl.annotateFunction(function (_aMatrix, _anotherMatrix) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_shape_1(_aMatrix), _shape_1(_anotherMatrix)),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_aMatrix, _anotherMatrix);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "List>>hadamardProduct: unequal shapes");
      }, []),
    );
  }, ["aMatrix", "anotherMatrix"]),
], [
  ["hankelMatrix"],
  ["c"],
  "eyA6YyB8CgkJbGV0IG0gPSBjLnNpemU7CgkJbGV0IHIgPSBbYy5sYXN0XSArKyBMaXN0KG0gLSAxLCAwKTsKCQloYW5rZWxNYXRyaXgoYywgcikKCX0=",
  sl.annotateFunction(function (_c) {
    /* Statements */
    let _m = _size_1(_c);
    let _r = _plusSignPlusSign_2(
      [_last_1(_c)],
      _List_2(_hyphenMinus_2(_m, 1n), 0n),
    );
    return _hankelMatrix_2(_c, _r);
  }, ["c"]),
], [
  ["hankelMatrix"],
  ["c", "r"],
  "eyA6YyA6ciB8CgkJbGV0IG0gPSBjLnNpemU7CgkJbGV0IG4gPSByLnNpemU7CgkJeyA6aSA6aiB8CgkJCWxldCBrID0gaSArIGogLSAxOwoJCQkoayA8PSBtKS5pZiB7CgkJCQljW2tdCgkJCX0gewoJCQkJcltrIC0gbSArIDFdCgkJCX0KCQl9LnRhYmxlKDEudG8obSksIDEudG8obikpCgl9",
  sl.annotateFunction(function (_c, _r) {
    /* Statements */
    let _m = _size_1(_c);
    let _n = _size_1(_r);
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        let _k = _hyphenMinus_2(_plusSign_2(_i, _j), 1n);
        return _if_3(
          _lessThanSignEqualsSign_2(_k, _m),
          sl.annotateFunction(function () {
            /* Statements */
            return _at_2(_c, _k);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _at_2(_r, _plusSign_2(_hyphenMinus_2(_k, _m), 1n));
          }, []),
        );
      }, ["i", "j"]),
      _to_2(1n, _m),
      _to_2(1n, _n),
    );
  }, ["c", "r"]),
], [
  ["heldKarpAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjLCB0XSA9IHVuY2hlY2tlZEhlbGRLYXJwQWxnb3JpdGhtKEZsb2F0KHNlbGYpKTsKCQlbYywgdC5MXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar8 = _assertIsOfSize_2(
      _uncheckedHeldKarpAlgorithm_1(_Float_1(_self)),
      2n,
    );
    let _c = _at_2(__SplVar8, 1n);
    let _t = _at_2(__SplVar8, 2n);
    return [_c, _L_1(_t)];
  }, ["self"]),
], [
  ["hilbertMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGY7CgkJeyA6aSA6aiB8CgkJCTEgLyAoaSArIGogLSAxKQoJCX0udGFibGUobS5vbmUudG8obSksIG4ub25lLnRvKG4pKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar9 = _assertIsOfSize_2(_self, 2n);
    let _m = _at_2(__SplVar9, 1n);
    let _n = _at_2(__SplVar9, 2n);
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _solidus_2(1n, _hyphenMinus_2(_plusSign_2(_i, _j), 1n));
      }, ["i", "j"]),
      _to_2(_one_1(_m), _m),
      _to_2(_one_1(_n), _n),
    );
  }, ["self"]),
], [
  ["homogeneousTranslationMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnNpemUgKyAxOwoJCWxldCBhbnN3ZXIgPSBrLmlkZW50aXR5TWF0cml4OwoJCTEudG9EbyhzZWxmLnNpemUpIHsgOmkgfAoJCQlhbnN3ZXJbaV1ba10gOj0gc2VsZltpXQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _plusSign_2(_size_1(_self), 1n);
    let _answer = _identityMatrix_1(_k);
    _toDo_3(
      1n,
      _size_1(_self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(_at_2(_answer, _i), _k, _at_2(_self, _i));
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["householderMatrix"],
  ["v"],
  "eyA6diB8CgkJdi5zaXplLmlkZW50aXR5TWF0cml4CgkJLQoJCSgyICogW3ZdLnRyYW5zcG9zZS5kb3QoW3ZdKSAvICh2LmRvdCh2KSkpCgl9",
  sl.annotateFunction(function (_v) {
    /* Statements */
    return _hyphenMinus_2(
      _identityMatrix_1(_size_1(_v)),
      _solidus_2(
        _asterisk_2(2n, _dot_2(_transpose_1([_v]), [_v])),
        _dot_2(_v, _v),
      ),
    );
  }, ["v"]),
], [
  ["inverseMatrix", "inverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZU1hdHJpeC5pZiB7CgkJCWxldCBuID0gc2VsZi5udW1iZXJPZlJvd3M7CgkJCShuID0gMkwpLmlmIHsKCQkJCWxldCBbYSwgYiwgYywgZF0gPSBzZWxmLmNhdGVuYXRlOwoJCQkJbGV0IHIgPSAxTCAvICgoYSAqIGQpIC0gKGIgKiBjKSk7CgkJCQlsZXQgbSA9IFtbZCwgYi4tXSwgW2MuLSwgYV1dOwoJCQkJciAqIG0KCQkJfSB7CgkJCQlsZXQgbSA9IHNlbGY7CgkJCQlsZXQgaSA9IG4uaWRlbnRpdHlNYXRyaXg7CgkJCQlsZXQgZSA9IChtICsrLmVhY2ggaSkucm93UmVkdWNlOwoJCQkJZS5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCWVhY2guZHJvcChuKQoJCQkJfQoJCQl9CgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1NlcXVlbmNlPj5pbnZlcnNlOiBtYXRyaXggbm90IHNxdWFyZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSquareMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _numberOfRows_1(_self);
        return _if_3(
          _equalsSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar10 = _assertIsOfSize_2(_catenate_1(_self), 4n);
            let _a = _at_2(__SplVar10, 1n);
            let _b = _at_2(__SplVar10, 2n);
            let _c = _at_2(__SplVar10, 3n);
            let _d = _at_2(__SplVar10, 4n);
            let _r = _solidus_2(
              1n,
              _hyphenMinus_2(_asterisk_2(_a, _d), _asterisk_2(_b, _c)),
            );
            let _m = [[_d, _hyphenMinus_1(_b)], [_hyphenMinus_1(_c), _a]];
            return _asterisk_2(_r, _m);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _self;
            let _i = _identityMatrix_1(_n);
            let _e = _rowReduce_1(
              _binaryApply_3(_each_1(_plusSignPlusSign_2), _m, _i),
            );
            return _collect_2(
              _e,
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _drop_2(_each, _n);
              }, ["each"]),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Sequence>>inverse: matrix not square");
      }, []),
    );
  }, ["self"]),
], [
  ["isBinaryMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeCAmIHsKCQkJc2VsZi5kZWVwQWxsU2F0aXNmeShpc0JpdC8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _deepAllSatisfy_2(_self, _isBit_1);
      }, []),
    );
  }, ["self"]),
], [
  ["isDiagonallyDominantMatrix"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBbbSwgbl0gPSBzZWxmLnNoYXBlOwoJCTEudG8obSkuYWxsU2F0aXNmeSB7IDppIHwKCQkJbGV0IHggPSBzZWxmW2ldW2ldLmFiczsKCQkJbGV0IHogPSAxLnRvKG4pLmNvbGxlY3QgeyA6aiB8CgkJCQkoaiA9IGkpLmlmIHsgMCB9IHsgc2VsZltpXVtqXS5hYnMgfQoJCQl9LnN1bTsKCQkJYUZ1bmN0aW9uKHgsIHopCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let __SplVar11 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar11, 1n);
    let _n = _at_2(__SplVar11, 2n);
    return _allSatisfy_2(
      _to_2(1n, _m),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _x = _abs_1(_at_2(_at_2(_self, _i), _i));
        let _z = _sum_1(
          _collect_2(
            _to_2(1n, _n),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _if_3(
                _equalsSign_2(_j, _i),
                sl.annotateFunction(function () {
                  /* Statements */
                  return 0n;
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _abs_1(_at_2(_at_2(_self, _i), _j));
                }, []),
              );
            }, ["j"]),
          ),
        );
        return _aFunction_2(_x, _z);
      }, ["i"]),
    );
  }, ["self", "aFunction/2"]),
], [
  ["isDiagonallyDominantMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0RpYWdvbmFsbHlEb21pbmFudE1hdHJpeChpc0dyZWF0ZXJPckVxdWFsLzIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isDiagonallyDominantMatrix_2(_self, _isGreaterOrEqual_2);
  }, ["self"]),
], [
  ["isLowerTriangularMatrix"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJc2VsZi5pc01hdHJpeCAmIHsKCQkJbGV0IFtyLCBjXSA9IHNlbGYuc2hhcGU7CgkJCTEudG8ociAtIGspLmFsbFNhdGlzZnkgeyA6aSB8CgkJCQkoaSArIDEgKyBrKS50byhjKS5hbGxTYXRpc2Z5IHsgOmogfAoJCQkJCXNlbGZbaV1bal0uaXNWZXJ5Q2xvc2UoMCkKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _ampersand_2(
      _isMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar12 = _assertIsOfSize_2(_shape_1(_self), 2n);
        let _r = _at_2(__SplVar12, 1n);
        let _c = _at_2(__SplVar12, 2n);
        return _allSatisfy_2(
          _to_2(1n, _hyphenMinus_2(_r, _k)),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _allSatisfy_2(
              _to_2(_plusSign_2(_plusSign_2(_i, 1n), _k), _c),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _isVeryClose_2(_at_2(_at_2(_self, _i), _j), 0n);
              }, ["j"]),
            );
          }, ["i"]),
        );
      }, []),
    );
  }, ["self", "k"]),
], [
  ["isLowerTriangularMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xvd2VyVHJpYW5ndWxhck1hdHJpeCgwKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isLowerTriangularMatrix_2(_self, 0n);
  }, ["self"]),
], [
  ["isNormalMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmOwoJCWxldCBiID0gYS5jb25qdWdhdGVUcmFuc3Bvc2U7CgkJYS5kb3QoYikgPSBiLmRvdChhKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _self;
    let _b = _conjugateTranspose_1(_a);
    return _equalsSign_2(_dot_2(_a, _b), _dot_2(_b, _a));
  }, ["self"]),
], [
  ["isOrthogonalMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtwLCBxXSA9IHNlbGYuc2hhcGU7CgkJKHAgPj0gcSkuaWYgewoJCQlzZWxmLnRyYW5zcG9zZS5kb3Qoc2VsZikuaXNWZXJ5Q2xvc2UocS5pZGVudGl0eU1hdHJpeCkKCQl9IHsKCQkJc2VsZi5kb3Qoc2VsZi50cmFuc3Bvc2UpLmlzVmVyeUNsb3NlKHAuaWRlbnRpdHlNYXRyaXgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar13 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _p = _at_2(__SplVar13, 1n);
    let _q = _at_2(__SplVar13, 2n);
    return _if_3(
      _greaterThanSignEqualsSign_2(_p, _q),
      sl.annotateFunction(function () {
        /* Statements */
        return _isVeryClose_2(
          _dot_2(_transpose_1(_self), _self),
          _identityMatrix_1(_q),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _isVeryClose_2(
          _dot_2(_self, _transpose_1(_self)),
          _identityMatrix_1(_p),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isUnitaryMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtwLCBxXSA9IHNlbGYuc2hhcGU7CgkJKHAgPj0gcSkuaWYgewoJCQlzZWxmLmNvbmp1Z2F0ZVRyYW5zcG9zZS5kb3Qoc2VsZikuaXNWZXJ5Q2xvc2UocS5pZGVudGl0eU1hdHJpeCkKCQl9IHsKCQkJc2VsZi5kb3Qoc2VsZi5jb25qdWdhdGVUcmFuc3Bvc2UpLmlzVmVyeUNsb3NlKHAuaWRlbnRpdHlNYXRyaXgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar14 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _p = _at_2(__SplVar14, 1n);
    let _q = _at_2(__SplVar14, 2n);
    return _if_3(
      _greaterThanSignEqualsSign_2(_p, _q),
      sl.annotateFunction(function () {
        /* Statements */
        return _isVeryClose_2(
          _dot_2(_conjugateTranspose_1(_self), _self),
          _identityMatrix_1(_q),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _isVeryClose_2(
          _dot_2(_self, _conjugateTranspose_1(_self)),
          _identityMatrix_1(_p),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isUpperTriangularMatrix"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJc2VsZi5pc01hdHJpeCAmIHsKCQkJbGV0IFtyLCBjXSA9IHNlbGYuc2hhcGU7CgkJCSgyIC0gaykudG8ocikuYWxsU2F0aXNmeSB7IDppIHwKCQkJCTEudG8oaSAtIDEgKyBrKS5hbGxTYXRpc2Z5IHsgOmogfAoJCQkJCXNlbGZbaV1bal0uaXNWZXJ5Q2xvc2UoMCkKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _ampersand_2(
      _isMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar15 = _assertIsOfSize_2(_shape_1(_self), 2n);
        let _r = _at_2(__SplVar15, 1n);
        let _c = _at_2(__SplVar15, 2n);
        return _allSatisfy_2(
          _to_2(_hyphenMinus_2(2n, _k), _r),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _allSatisfy_2(
              _to_2(1n, _plusSign_2(_hyphenMinus_2(_i, 1n), _k)),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _isVeryClose_2(_at_2(_at_2(_self, _i), _j), 0n);
              }, ["j"]),
            );
          }, ["i"]),
        );
      }, []),
    );
  }, ["self", "k"]),
], [
  ["isUpperTriangularMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1VwcGVyVHJpYW5ndWxhck1hdHJpeCgwKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isUpperTriangularMatrix_2(_self, 0n);
  }, ["self"]),
], [
  ["kroneckerProduct"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IG0gPSBhLnNpemU7CgkJbGV0IG4gPSBhWzFdLnNpemU7CgkJbGV0IHAgPSBiLnNpemU7CgkJbGV0IHEgPSBiWzFdLnNpemU7CgkJbGV0IHIgPSBtICogcDsKCQlsZXQgYyA9IG4gKiBxOwoJCWxldCBhbnN3ZXIgPSB7IExpc3QoYywgMCkgfSAhIHI7CgkJMS50b0RvKG0pIHsgOmkgfAoJCQkxLnRvRG8obikgeyA6aiB8CgkJCQkxLnRvRG8ocCkgeyA6ayB8CgkJCQkJMS50b0RvKHEpIHsgOmwgfAoJCQkJCQlhbnN3ZXJbcCAqIChpIC0gMSkgKyBrXVtxICogKGogLSAxKSArIGxdIDo9IGFbaV1bal0gKiBiW2tdW2xdCgkJCQkJfQoJCQkJfQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let _m = _size_1(_a);
    let _n = _size_1(_at_2(_a, 1n));
    let _p = _size_1(_b);
    let _q = _size_1(_at_2(_b, 1n));
    let _r = _asterisk_2(_m, _p);
    let _c = _asterisk_2(_n, _q);
    let _answer = _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _List_2(_c, 0n);
      }, []),
      _r,
    );
    _toDo_3(
      1n,
      _m,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          1n,
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _toDo_3(
              1n,
              _p,
              sl.annotateFunction(function (_k) {
                /* Statements */
                return _toDo_3(
                  1n,
                  _q,
                  sl.annotateFunction(function (_l) {
                    /* Statements */
                    return _putInPlace_3(
                      _at_2(
                        _answer,
                        _plusSign_2(
                          _asterisk_2(_p, _hyphenMinus_2(_i, 1n)),
                          _k,
                        ),
                      ),
                      _plusSign_2(_asterisk_2(_q, _hyphenMinus_2(_j, 1n)), _l),
                      _asterisk_2(
                        _at_2(_at_2(_a, _i), _j),
                        _at_2(_at_2(_b, _k), _l),
                      ),
                    );
                  }, ["l"]),
                );
              }, ["k"]),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["a", "b"]),
], [
  ["kuhnMunkresAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikudW5jaGVja2VkS3Vobk11bmtyZXNBbGdvcml0aG0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedKuhnMunkresAlgorithm_1(_Float_1(_self));
  }, ["self"]),
], [
  ["liftplanMatrix"],
  ["m1", "m2"],
  "eyA6bTEgOm0yIHwKCQltMi5pc1ZlY3Rvci5pZlRydWUgewoJCQltMiA6PSBtMi5pbnRlZ2VyU2VxdWVuY2VNYXRyaXgoJ0NvbHVtbicpCgkJfTsKCQltMi5kb3QobTEpCgl9",
  sl.annotateFunction(function (_m1, _m2) {
    /* Statements */
    _ifTrue_2(
      _isVector_1(_m2),
      sl.annotateFunction(function () {
        /* Statements */
        return _m2 = _integerSequenceMatrix_2(_m2, "Column");
      }, []),
    );
    return _dot_2(_m2, _m1);
  }, ["m1", "m2"]),
], [
  ["lowerTriangularize"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJbGV0IG0gPSBzZWxmLmFzc2VydElzTWF0cml4KCdMaXN0Pj5sb3dlclRyaWFuZ3VsYXJpemUnKTsKCQlsZXQgW3IsIGNdID0gbS5zaGFwZTsKCQkxLnRvRG8ociAtIGspIHsgOmkgfAoJCQkoaSArIDEgKyBrKS50b0RvKGMpIHsgOmogfAoJCQkJbVtpXVtqXSA6PSAwCgkJCX0KCQl9OwoJCW0KCX0=",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    let _m = _assertIsMatrix_2(_self, "List>>lowerTriangularize");
    let __SplVar16 = _assertIsOfSize_2(_shape_1(_m), 2n);
    let _r = _at_2(__SplVar16, 1n);
    let _c = _at_2(__SplVar16, 2n);
    _toDo_3(
      1n,
      _hyphenMinus_2(_r, _k),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          _plusSign_2(_plusSign_2(_i, 1n), _k),
          _c,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _putInPlace_3(_at_2(_m, _i), _j, 0n);
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _m;
  }, ["self", "k"]),
], [
  ["lowerTriangularize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb3dlclRyaWFuZ3VsYXJpemUoMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lowerTriangularize_2(_self, 0n);
  }, ["self"]),
], [
  ["luDecomposition"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLmFzc2VydElzU3F1YXJlTWF0cml4KCdMaXN0Pj5sdURlY29tcG9zaXRpb24nKTsKCQlsZXQgbiA9IHNlbGYuc2l6ZTsKCQlsZXQgcCA9IG0ubHVEZWNvbXBvc2l0aW9uUGl2b3RNYXRyaXg7CgkJbGV0IG0yID0gcC5kb3QobSk7CgkJbGV0IGwgPSBuLmlkZW50aXR5TWF0cml4OwoJCWxldCB1ID0gbi5pZGVudGl0eU1hdHJpeDsKCQkxLnRvRG8obikgeyA6aiB8CgkJCTEudG9EbyhqKSB7IDppIHwKCQkJCWxldCBzdW0gPSAwOwoJCQkJMS50b0RvKGkgLSAxKSB7IDprIHwKCQkJCQlzdW0gOj0gc3VtICsgKHVba11bal0gKiBsW2ldW2tdKQoJCQkJfTsKCQkJCXVbaV1bal0gOj0gbTJbaV1bal0gLSBzdW0KCQkJfTsKCQkJai50b0RvKG4pIHsgOmkgfAoJCQkJbGV0IHN1bSA9IDA7CgkJCQkxLnRvRG8oaiAtIDEpIHsgOmsgfAoJCQkJCXN1bSA6PSBzdW0gKyAodVtrXVtqXSAqIGxbaV1ba10pCgkJCQl9OwoJCQkJbFtpXVtqXSA6PSAobTJbaV1bal0gLSBzdW0pIC8gdVtqXVtqXQoJCQl9CgkJfTsKCQlbbCwgdSwgcF0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _assertIsSquareMatrix_2(_self, "List>>luDecomposition");
    let _n = _size_1(_self);
    let _p = _luDecompositionPivotMatrix_1(_m);
    let _m2 = _dot_2(_p, _m);
    let _l = _identityMatrix_1(_n);
    let _u = _identityMatrix_1(_n);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_j) {
        /* Statements */
        _toDo_3(
          1n,
          _j,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _sum = 0n;
            _toDo_3(
              1n,
              _hyphenMinus_2(_i, 1n),
              sl.annotateFunction(function (_k) {
                /* Statements */
                return _sum = _plusSign_2(
                  _sum,
                  _asterisk_2(
                    _at_2(_at_2(_u, _k), _j),
                    _at_2(_at_2(_l, _i), _k),
                  ),
                );
              }, ["k"]),
            );
            return _putInPlace_3(
              _at_2(_u, _i),
              _j,
              _hyphenMinus_2(_at_2(_at_2(_m2, _i), _j), _sum),
            );
          }, ["i"]),
        );
        return _toDo_3(
          _j,
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _sum = 0n;
            _toDo_3(
              1n,
              _hyphenMinus_2(_j, 1n),
              sl.annotateFunction(function (_k) {
                /* Statements */
                return _sum = _plusSign_2(
                  _sum,
                  _asterisk_2(
                    _at_2(_at_2(_u, _k), _j),
                    _at_2(_at_2(_l, _i), _k),
                  ),
                );
              }, ["k"]),
            );
            return _putInPlace_3(
              _at_2(_l, _i),
              _j,
              _solidus_2(
                _hyphenMinus_2(_at_2(_at_2(_m2, _i), _j), _sum),
                _at_2(_at_2(_u, _j), _j),
              ),
            );
          }, ["i"]),
        );
      }, ["j"]),
    );
    return [_l, _u, _p];
  }, ["self"]),
], [
  ["luDecompositionPivotMatrix"],
  ["m"],
  "eyA6bSB8CgkJbGV0IG4gPSBtLnNpemU7CgkJbGV0IHAgPSBuLmlkZW50aXR5TWF0cml4OwoJCTEudG9EbyhuKSB7IDppIHwKCQkJbGV0IG1heCA9IG1baV1baV07CgkJCWxldCByb3cgPSBpOwoJCQlpLnRvRG8obikgeyA6aiB8CgkJCQlsZXQgZSA9IG1bal1baV07CgkJCQkoZSA+IG1heCkuaWZUcnVlIHsKCQkJCQltYXggOj0gZTsKCQkJCQlyb3cgOj0gagoJCQkJfQoJCQl9OwoJCQkoaSAhPSByb3cpLmlmVHJ1ZSB7CgkJCQlwLnN3YXBXaXRoIShpLCByb3cpCgkJCX0KCQl9OwoJCXAKCX0=",
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _n = _size_1(_m);
    let _p = _identityMatrix_1(_n);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _max = _at_2(_at_2(_m, _i), _i);
        let _row = _i;
        _toDo_3(
          _i,
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _e = _at_2(_at_2(_m, _j), _i);
            return _ifTrue_2(
              _greaterThanSign_2(_e, _max),
              sl.annotateFunction(function () {
                /* Statements */
                _max = _e;
                return _row = _j;
              }, []),
            );
          }, ["j"]),
        );
        return _ifTrue_2(
          _exclamationMarkEqualsSign_2(_i, _row),
          sl.annotateFunction(function () {
            /* Statements */
            return _swapWithInPlace_3(_p, _i, _row);
          }, []),
        );
      }, ["i"]),
    );
    return _p;
  }, ["m"]),
], [
  ["matchPairs"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtfLCBpXSA9IHNlbGYua3Vobk11bmtyZXNBbGdvcml0aG07CgkJbGV0IGsgPSBpLnNpemU7CgkJW2ksIDEudG8oayldLnRyYW5zcG9zZS5zZWxlY3QgeyA6ZWFjaCB8CgkJCWVhY2hbMV0gIT0gMAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar17 = _assertIsOfSize_2(_kuhnMunkresAlgorithm_1(_self), 2n);
    let __SplUnused34 = _at_2(__SplVar17, 1n);
    let _i = _at_2(__SplVar17, 2n);
    let _k = _size_1(_i);
    return _select_2(
      _transpose_1([_i, _to_2(1n, _k)]),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_at_2(_each, 1n), 0n);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["matrixCorrelation"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJYS5jb3ZhcmlhbmNlKGIpIC8gKi5vdXRlcihhLnN0YW5kYXJkRGV2aWF0aW9uLCBiLnN0YW5kYXJkRGV2aWF0aW9uKQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _solidus_2(
      _covariance_2(_a, _b),
      _outer_3(_asterisk_2, _standardDeviation_1(_a), _standardDeviation_1(_b)),
    );
  }, ["a", "b"]),
], [
  ["matrixPower"],
  ["m", "p"],
  "eyA6bSA6cCB8CgkJbGV0IFthLCBiXSA9IG0uc2hhcGU7CgkJKGEgPSBiKS5pZiB7CgkJCWxldCByID0gW2IsIGFdLnplcm9NYXRyaXg7CgkJCXAuY2FzZU9mKAoJCQkJWwoJCQkJCTAgLT4gewoJCQkJCQkxLnRvRG8oYikgeyA6aSB8CgkJCQkJCQkxLnRvRG8oYSkgeyA6aiB8CgkJCQkJCQkJKGkgPSBqKS5pZiB7CgkJCQkJCQkJCXJbaV1bal0gOj0gMQoJCQkJCQkJCX0gewoJCQkJCQkJCQlyW2ldW2pdIDo9IDAKCQkJCQkJCQl9CgkJCQkJCQl9CgkJCQkJCX0KCQkJCQl9LAoJCQkJCTEgLT4gewoJCQkJCQkxLnRvRG8oYikgeyA6aSB8CgkJCQkJCQkxLnRvRG8oYSkgeyA6aiB8CgkJCQkJCQkJcltpXVtqXSA6PSBtW2ldW2pdCgkJCQkJCQl9CgkJCQkJCX0KCQkJCQl9CgkJCQldCgkJCSkgewoJCQkJciA6PSBtOwoJCQkJMi50b0RvKHApIHsgOmkgfAoJCQkJCXIgOj0gci5kb3QobSkKCQkJCX0KCQkJfTsKCQkJcgoJCX0gewoJCQltLmVycm9yKCdMaXN0Pj5tYXRyaXhQb3dlcjogaW52YWxpZCBtYXRyaXgnKQoJCX0KCX0=",
  sl.annotateFunction(function (_m, _p) {
    /* Statements */
    let __SplVar18 = _assertIsOfSize_2(_shape_1(_m), 2n);
    let _a = _at_2(__SplVar18, 1n);
    let _b = _at_2(__SplVar18, 2n);
    return _if_3(
      _equalsSign_2(_a, _b),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = _zeroMatrix_1([_b, _a]);
        _caseOf_3(
          _p,
          [
            _hyphenMinusGreaterThanSign_2(
              0n,
              sl.annotateFunction(function () {
                /* Statements */
                return _toDo_3(
                  1n,
                  _b,
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    return _toDo_3(
                      1n,
                      _a,
                      sl.annotateFunction(function (_j) {
                        /* Statements */
                        return _if_3(
                          _equalsSign_2(_i, _j),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return _putInPlace_3(_at_2(_r, _i), _j, 1n);
                          }, []),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return _putInPlace_3(_at_2(_r, _i), _j, 0n);
                          }, []),
                        );
                      }, ["j"]),
                    );
                  }, ["i"]),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _toDo_3(
                  1n,
                  _b,
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    return _toDo_3(
                      1n,
                      _a,
                      sl.annotateFunction(function (_j) {
                        /* Statements */
                        return _putInPlace_3(
                          _at_2(_r, _i),
                          _j,
                          _at_2(_at_2(_m, _i), _j),
                        );
                      }, ["j"]),
                    );
                  }, ["i"]),
                );
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            _r = _m;
            return _toDo_3(
              2n,
              _p,
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _r = _dot_2(_r, _m);
              }, ["i"]),
            );
          }, []),
        );
        return _r;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_m, "List>>matrixPower: invalid matrix");
      }, []),
    );
  }, ["m", "p"]),
], [
  ["matrixRank"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yb3dSZWR1Y2UuY291bnQgeyA6ZWFjaCB8CgkJCWVhY2guYWxsU2F0aXNmeSB7IDppdGVtIHwKCQkJCWl0ZW0uaXNWZXJ5Q2xvc2UoMCkKCQkJfS5ub3QKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _count_2(
      _rowReduce_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _not_1(
          _allSatisfy_2(
            _each,
            sl.annotateFunction(function (_item) {
              /* Statements */
              return _isVeryClose_2(_item, 0n);
            }, ["item"]),
          ),
        );
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["minor"],
  ["self", "i", "j"],
  "eyA6c2VsZiA6aSA6aiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJc2VsZi5zdWJtYXRyaXgoCgkJCW0uaW90YS53aXRob3V0IShpKSwKCQkJbi5pb3RhLndpdGhvdXQhKGopCgkJKS5kZXRlcm1pbmFudAoJfQ==",
  sl.annotateFunction(function (_self, _i, _j) {
    /* Statements */
    let __SplVar19 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar19, 1n);
    let _n = _at_2(__SplVar19, 2n);
    return _determinant_1(
      _submatrix_3(
        _self,
        _withoutInPlace_2(_iota_1(_m), _i),
        _withoutInPlace_2(_iota_1(_n), _j),
      ),
    );
  }, ["self", "i", "j"]),
], [
  ["minors"],
  ["self", "anInteger", "aFunction/1"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphRnVuY3Rpb24vMSB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJbGV0IHAgPSAxLnRvKG0pLnN1YnNldHMgeyA6eCB8IHguc2l6ZSA9IGFuSW50ZWdlciB9OwoJCWxldCBxID0gMS50byhuKS5zdWJzZXRzIHsgOnggfCB4LnNpemUgPSBhbkludGVnZXIgfTsKCQlwLmNvbGxlY3QgeyA6aSB8CgkJCXEuY29sbGVjdCB7IDpqIHwKCQkJCWFGdW5jdGlvbihzZWxmLnN1Ym1hdHJpeChpLCBqKSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anInteger, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _anInteger, _aFunction_1",
    ); /* Statements */
    let __SplVar20 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar20, 1n);
    let _n = _at_2(__SplVar20, 2n);
    let _p = _subsets_2(
      _to_2(1n, _m),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _equalsSign_2(_size_1(_x), _anInteger);
      }, ["x"]),
    );
    let _q = _subsets_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _equalsSign_2(_size_1(_x), _anInteger);
      }, ["x"]),
    );
    return _collect_2(
      _p,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _collect_2(
          _q,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _aFunction_1(_submatrix_3(_self, _i, _j));
          }, ["j"]),
        );
      }, ["i"]),
    );
  }, ["self", "anInteger", "aFunction/1"]),
], [
  ["minors", "compoundMatrix"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkoYW5JbnRlZ2VyID0gMCkuaWYgewoJCQlbWzFdXQoJCX0gewoJCQlzZWxmLm1pbm9ycyhhbkludGVnZXIsIGRldGVybWluYW50LzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_anInteger, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [[1n]];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _minors_3(_self, _anInteger, _determinant_1);
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["minors"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJeyA6aSA6aiB8CgkJCWxldCByID0gbSAtIGkgKyAxOwoJCQlsZXQgYyA9IG4gLSBqICsgMTsKCQkJc2VsZi5zdWJtYXRyaXgoCgkJCQltLmlvdGEud2l0aG91dCEociksCgkJCQluLmlvdGEud2l0aG91dCEoYykKCQkJKS5kZXRlcm1pbmFudAoJCX0udGFibGUoMS50byhtKSwgMS50byhuKSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar21 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar21, 1n);
    let _n = _at_2(__SplVar21, 2n);
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        let _r = _plusSign_2(_hyphenMinus_2(_m, _i), 1n);
        let _c = _plusSign_2(_hyphenMinus_2(_n, _j), 1n);
        return _determinant_1(
          _submatrix_3(
            _self,
            _withoutInPlace_2(_iota_1(_m), _r),
            _withoutInPlace_2(_iota_1(_n), _c),
          ),
        );
      }, ["i", "j"]),
      _to_2(1n, _m),
      _to_2(1n, _n),
    );
  }, ["self"]),
], [
  ["offDiagonalMean"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJbGV0IGsgPSAobSAqIG4pIC0gbS5taW4obik7CgkJbGV0IHogPSAwOwoJCTEudG9EbyhtKSB7IDppIHwKCQkJbGV0IHIgPSBzZWxmW2ldOwoJCQkxLnRvRG8obikgeyA6aiB8CgkJCQkoaSAhPSBqKS5pZlRydWUgewoJCQkJCXogOj0geiArIHJbal0KCQkJCX0KCQkJfQoJCX07CgkJeiAvIGsKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar22 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar22, 1n);
    let _n = _at_2(__SplVar22, 2n);
    let _k = _hyphenMinus_2(_asterisk_2(_m, _n), _min_2(_m, _n));
    let _z = 0n;
    _toDo_3(
      1n,
      _m,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _r = _at_2(_self, _i);
        return _toDo_3(
          1n,
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_i, _j),
              sl.annotateFunction(function () {
                /* Statements */
                return _z = _plusSign_2(_z, _at_2(_r, _j));
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _solidus_2(_z, _k);
  }, ["self"]),
], [
  ["orthogonalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ncmFtU2NobWlkdFByb2Nlc3MKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _gramSchmidtProcess_1(_self);
  }, ["self"]),
], [
  ["permanent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZU1hdHJpeC5pZiB7CgkJCWxldCBzaXplID0gc2VsZi5udW1iZXJPZlJvd3M7CgkJCWxldCBhcnJheSA9IHNlbGY7CgkJCWxldCBhbnN3ZXIgPSAwTDsKCQkJc2l6ZS5pb3RhLnBsYWluQ2hhbmdlc0RvIHsgOnAgfAoJCQkJbGV0IHNpZ24gPSBwLnBlcm11dGF0aW9uU3ltYm9sOwoJCQkJbGV0IGVudHJpZXMgPSBwLndpdGhJbmRleENvbGxlY3QgeyA6aSA6aiB8CgkJCQkJYXJyYXlbaV1bal0KCQkJCX07CgkJCQlhbnN3ZXIgOj0gYW5zd2VyICsgZW50cmllcy5wcm9kdWN0CgkJCX07CgkJCWFuc3dlcgoJCX0gewoJCQlzZWxmLmlmRW1wdHkgewoJCQkJMUwKCQkJfSB7CgkJCQlzZWxmLmVycm9yKCdMaXN0Pj5wZXJtYW5lbnQ6IG5vdCBkZWZpbmVkIGF0IG5vbi1zcXVhcmUgbWF0cmljZXMnKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSquareMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _size = _numberOfRows_1(_self);
        let _array = _self;
        let _answer = 0n;
        _plainChangesDo_2(
          _iota_1(_size),
          sl.annotateFunction(function (_p) {
            /* Statements */
            let _sign = _permutationSymbol_1(_p);
            let _entries = _withIndexCollect_2(
              _p,
              sl.annotateFunction(function (_i, _j) {
                /* Statements */
                return _at_2(_at_2(_array, _i), _j);
              }, ["i", "j"]),
            );
            return _answer = _plusSign_2(_answer, _product_1(_entries));
          }, ["p"]),
        );
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifEmpty_3(
          _self,
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(
              _self,
              "List>>permanent: not defined at non-square matrices",
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["pseudoInverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt1LCBzLCB2XSA9IHNlbGYuc2luZ3VsYXJWYWx1ZURlY29tcG9zaXRpb247CgkJbGV0IGkgPSBzLmRlZXBDb2xsZWN0IHsgOnggfAoJCQl4LmlzWmVyby5pZiB7CgkJCQkwCgkJCX0gewoJCQkJMSAvIHgKCQkJfQoJCX07CgkJdi5kb3QoaSkuZG90KHUudHJhbnNwb3NlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar23 = _assertIsOfSize_2(
      _singularValueDecomposition_1(_self),
      3n,
    );
    let _u = _at_2(__SplVar23, 1n);
    let _s = _at_2(__SplVar23, 2n);
    let _v = _at_2(__SplVar23, 3n);
    let _i = _deepCollect_2(
      _s,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _if_3(
          _isZero_1(_x),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(1n, _x);
          }, []),
        );
      }, ["x"]),
    );
    return _dot_2(_dot_2(_v, _i), _transpose_1(_u));
  }, ["self"]),
], [
  ["qrDecomposition"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJbGV0IHFyID0gc2VsZi5kZWVwQ29weTsKCQlsZXQgcSA9IFttLCBuXS56ZXJvTWF0cml4OwoJCWxldCByID0gW20sIG5dLnplcm9NYXRyaXg7CgkJMS50b0RvKG4pIHsgOmsgfAoJCQlsZXQgbm9ybSA9IDA7CgkJCWsudG9EbyhtKSB7IDppIHwKCQkJCW5vcm0gOj0gbm9ybS5oeXBvdGVudXNlKHFyW2ldW2tdKQoJCQl9OwoJCQlub3JtLmlzWmVyby5pZkZhbHNlIHsKCQkJCShxcltrXVtrXSA8IDApLmlmVHJ1ZSB7CgkJCQkJbm9ybSA6PSBub3JtLm5lZ2F0ZQoJCQkJfTsKCQkJCWsudG9EbyhtKSB7IDppIHwKCQkJCQlxcltpXVtrXSA6PSBxcltpXVtrXSAvIG5vcm0KCQkJCX07CgkJCQlxcltrXVtrXSA6PSBxcltrXVtrXSArIDE7CgkJCQkoayArIDEpLnRvRG8obikgeyA6aiB8CgkJCQkJbGV0IHMgPSAwOwoJCQkJCWsudG9EbyhtKSB7IDppIHwKCQkJCQkJcyA6PSBzICsgKHFyW2ldW2tdICogcXJbaV1bal0pCgkJCQkJfTsKCQkJCQlzIDo9IHMubmVnYXRlIC8gcXJba11ba107CgkJCQkJay50b0RvKG0pIHsgOmkgfAoJCQkJCQlxcltpXVtqXSA6PSBxcltpXVtqXSArIChzICogcXJbaV1ba10pOwoJCQkJCQkoaSA8IGopLmlmVHJ1ZSB7CgkJCQkJCQlyW2ldW2pdIDo9IHFyW2ldW2pdCgkJCQkJCX0KCQkJCQl9CgkJCQl9CgkJCX07CgkJCXJba11ba10gOj0gbm9ybS5uZWdhdGUKCQl9OwoJCW4udG9CeURvKDEsIC0xKSB7IDprIHwKCQkJcVtrXVtrXSA6PSAxOwoJCQlrLnRvRG8obikgeyA6aiB8CgkJCQlxcltrXVtrXS5pc1plcm8uaWZGYWxzZSB7CgkJCQkJbGV0IHMgPSAwOwoJCQkJCWsudG9EbyhtKSB7IDppIHwKCQkJCQkJcyA6PSBzICsgKHFyW2ldW2tdICogcVtpXVtqXSkKCQkJCQl9OwoJCQkJCXMgOj0gcy5uZWdhdGUgLyBxcltrXVtrXTsKCQkJCQlrLnRvRG8obSkgeyA6aSB8CgkJCQkJCXFbaV1bal0gOj0gcVtpXVtqXSArIChzICogcXJbaV1ba10pCgkJCQkJfQoJCQkJfQoJCQl9CgkJfTsKCQlbcSwgcl0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar24 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar24, 1n);
    let _n = _at_2(__SplVar24, 2n);
    let _qr = _deepCopy_1(_self);
    let _q = _zeroMatrix_1([_m, _n]);
    let _r = _zeroMatrix_1([_m, _n]);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_k) {
        /* Statements */
        let _norm = 0n;
        _toDo_3(
          _k,
          _m,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _norm = _hypotenuse_2(_norm, _at_2(_at_2(_qr, _i), _k));
          }, ["i"]),
        );
        _ifFalse_2(
          _isZero_1(_norm),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _lessThanSign_2(_at_2(_at_2(_qr, _k), _k), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _norm = _negate_1(_norm);
              }, []),
            );
            _toDo_3(
              _k,
              _m,
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _putInPlace_3(
                  _at_2(_qr, _i),
                  _k,
                  _solidus_2(_at_2(_at_2(_qr, _i), _k), _norm),
                );
              }, ["i"]),
            );
            _putInPlace_3(
              _at_2(_qr, _k),
              _k,
              _plusSign_2(_at_2(_at_2(_qr, _k), _k), 1n),
            );
            return _toDo_3(
              _plusSign_2(_k, 1n),
              _n,
              sl.annotateFunction(function (_j) {
                /* Statements */
                let _s = 0n;
                _toDo_3(
                  _k,
                  _m,
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    return _s = _plusSign_2(
                      _s,
                      _asterisk_2(
                        _at_2(_at_2(_qr, _i), _k),
                        _at_2(_at_2(_qr, _i), _j),
                      ),
                    );
                  }, ["i"]),
                );
                _s = _solidus_2(_negate_1(_s), _at_2(_at_2(_qr, _k), _k));
                return _toDo_3(
                  _k,
                  _m,
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    _putInPlace_3(
                      _at_2(_qr, _i),
                      _j,
                      _plusSign_2(
                        _at_2(_at_2(_qr, _i), _j),
                        _asterisk_2(_s, _at_2(_at_2(_qr, _i), _k)),
                      ),
                    );
                    return _ifTrue_2(
                      _lessThanSign_2(_i, _j),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _putInPlace_3(
                          _at_2(_r, _i),
                          _j,
                          _at_2(_at_2(_qr, _i), _j),
                        );
                      }, []),
                    );
                  }, ["i"]),
                );
              }, ["j"]),
            );
          }, []),
        );
        return _putInPlace_3(_at_2(_r, _k), _k, _negate_1(_norm));
      }, ["k"]),
    );
    _toByDo_4(
      _n,
      1n,
      -1n,
      sl.annotateFunction(function (_k) {
        /* Statements */
        _putInPlace_3(_at_2(_q, _k), _k, 1n);
        return _toDo_3(
          _k,
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ifFalse_2(
              _isZero_1(_at_2(_at_2(_qr, _k), _k)),
              sl.annotateFunction(function () {
                /* Statements */
                let _s = 0n;
                _toDo_3(
                  _k,
                  _m,
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    return _s = _plusSign_2(
                      _s,
                      _asterisk_2(
                        _at_2(_at_2(_qr, _i), _k),
                        _at_2(_at_2(_q, _i), _j),
                      ),
                    );
                  }, ["i"]),
                );
                _s = _solidus_2(_negate_1(_s), _at_2(_at_2(_qr, _k), _k));
                return _toDo_3(
                  _k,
                  _m,
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    return _putInPlace_3(
                      _at_2(_q, _i),
                      _j,
                      _plusSign_2(
                        _at_2(_at_2(_q, _i), _j),
                        _asterisk_2(_s, _at_2(_at_2(_qr, _i), _k)),
                      ),
                    );
                  }, ["i"]),
                );
              }, []),
            );
          }, ["j"]),
        );
      }, ["k"]),
    );
    return [_q, _r];
  }, ["self"]),
], [
  ["recurrenceMatrix"],
  ["data", "dimension", "delay", "metric"],
  "eyA6ZGF0YSA6ZGltZW5zaW9uIDpkZWxheSA6bWV0cmljIHwKCQlsZXQgbiA9IGRhdGEuc2l6ZSAtICgoZGltZW5zaW9uIC0gMSkgKiBkZWxheSk7CgkJbGV0IG0gPSBbMF0ucmVzaGFwZShbbiBuXSk7CgkJbGV0IFtmLzEsIGcvMV0gPSBtZXRyaWMuY2FzZU9mKFsKCQkJJ01hbmhhdHRhbicgLT4geyBbYWJzLzEsIHN1bS8xXSB9LAoJCQknRXVjbGlkZWFuJyAtPiB7IFtzcXVhcmUvMSwgeyA6eCB8IHguc3VtLnNxcnQgfV0gfSwKCQkJJ1N1cHJlbXVtJyAtPiB7IFthYnMvMSwgbWF4LzFdIH0KCQldKTsKCQkxLnRvRG8obikgeyA6aSB8CgkJCWkudG9EbyhuKSB7IDpqIHwKCQkJCWxldCB4ID0gMC50byhkaW1lbnNpb24gLSAxKS5jb2xsZWN0IHsgOmsgfAoJCQkJCWYoZGF0YVtpICsgKGsgKiBkZWxheSldIC0gZGF0YVtqICsgKGsgKiBkZWxheSldKQoJCQkJfTsKCQkJCW1baV1bal0gOj0gbVtqXVtpXSA6PSBnKHgpCgkJCX0KCQl9OwoJCW0KCX0=",
  sl.annotateFunction(function (_data, _dimension, _delay, _metric) {
    /* Statements */
    let _n = _hyphenMinus_2(
      _size_1(_data),
      _asterisk_2(_hyphenMinus_2(_dimension, 1n), _delay),
    );
    let _m = _reshape_2([0n], [_n, _n]);
    let __SplVar25 = _assertIsOfSize_2(
      _caseOf_2(_metric, [
        _hyphenMinusGreaterThanSign_2(
          "Manhattan",
          sl.annotateFunction(function () {
            /* Statements */
            return [_abs_1, _sum_1];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Euclidean",
          sl.annotateFunction(function () {
            /* Statements */
            return [
              _square_1,
              sl.annotateFunction(function (_x) {
                /* Statements */
                return _sqrt_1(_sum_1(_x));
              }, ["x"]),
            ];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Supremum",
          sl.annotateFunction(function () {
            /* Statements */
            return [_abs_1, _max_1];
          }, []),
        ),
      ]),
      2n,
    );
    let _f_1 = _at_2(__SplVar25, 1n);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    let _g_1 = _at_2(__SplVar25, 2n);
    sl.splArityCheck(_g_1, 1, "Initializer: _g_1");
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          _i,
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _x = _collect_2(
              _to_2(0n, _hyphenMinus_2(_dimension, 1n)),
              sl.annotateFunction(function (_k) {
                /* Statements */
                return _f_1(
                  _hyphenMinus_2(
                    _at_2(_data, _plusSign_2(_i, _asterisk_2(_k, _delay))),
                    _at_2(_data, _plusSign_2(_j, _asterisk_2(_k, _delay))),
                  ),
                );
              }, ["k"]),
            );
            return _putInPlace_3(
              _at_2(_m, _i),
              _j,
              _putInPlace_3(_at_2(_m, _j), _i, _g_1(_x)),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _m;
  }, ["data", "dimension", "delay", "metric"]),
], [
  ["recurrenceMatrix"],
  ["data", "dimension", "delay", "metric", "theshold"],
  "eyA6ZGF0YSA6ZGltZW5zaW9uIDpkZWxheSA6bWV0cmljIDp0aGVzaG9sZCB8CgkJbGV0IG0gPSBkYXRhLnJlY3VycmVuY2VNYXRyaXgoZGltZW5zaW9uLCBkZWxheSwgbWV0cmljKTsKCQkobSA8IHRoZXNob2xkKS5ib29sZQoJfQ==",
  sl.annotateFunction(function (_data, _dimension, _delay, _metric, _theshold) {
    /* Statements */
    let _m = _recurrenceMatrix_4(_data, _dimension, _delay, _metric);
    return _boole_1(_lessThanSign_2(_m, _theshold));
  }, ["data", "dimension", "delay", "metric", "theshold"]),
], [
  ["reducedRowEchelonForm"],
  ["self"],
  "eyA6c2VsZiB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCWxldCBsZWFkID0gMTsKCQkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJCTEudG9EbyhtKSB7IDpyIHwKCQkJCWxldCBpID0gcjsKCQkJCShsZWFkID4gbikuaWZUcnVlIHsKCQkJCQlzZWxmLnJldHVybgoJCQkJfTsKCQkJCXsKCQkJCQlzZWxmW2ldW2xlYWRdLmlzWmVybwoJCQkJfS53aGlsZVRydWUgewoJCQkJCWkgOj0gaSArIDE7CgkJCQkJKGkgPiBtKS5pZlRydWUgewoJCQkJCQlpIDo9IHI7CgkJCQkJCWxlYWQgOj0gbGVhZCArIDE7CgkJCQkJCShsZWFkID4gbikuaWZUcnVlIHsKCQkJCQkJCXNlbGYucmV0dXJuCgkJCQkJCX0KCQkJCQl9CgkJCQl9OwoJCQkJc2VsZi5zd2FwV2l0aCEoaSwgcik7CgkJCQlsZXQgZCA9IHNlbGZbcl1bbGVhZF07CgkJCQkoZC5hYnMgPiAxLjBFLTEwKS5pZlRydWUgewoJCQkJCXNlbGZbcl0uY29sbGVjdCEgeyA6ZWFjaCB8CgkJCQkJCWVhY2ggLyBkCgkJCQkJfQoJCQkJfTsKCQkJCTEudG9EbyhtKSB7IDppIHwKCQkJCQkoaSAhPSByKS5pZlRydWUgewoJCQkJCQlsZXQgZSA9IHNlbGZbaV1bbGVhZF07CgkJCQkJCTEudG9EbyhuKSB7IDpjIHwKCQkJCQkJCXNlbGZbaV1bY10gOj0gc2VsZltpXVtjXSAtIChzZWxmW3JdW2NdICogZSkKCQkJCQkJfQoJCQkJCX0KCQkJCX07CgkJCQlsZWFkIDo9IGxlYWQgKyAxCgkJCX07CgkJCXNlbGYKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _lead = 1n;
      let __SplVar26 = _assertIsOfSize_2(_shape_1(_self), 2n);
      let _m = _at_2(__SplVar26, 1n);
      let _n = _at_2(__SplVar26, 2n);
      _toDo_3(
        1n,
        _m,
        sl.annotateFunction(function (_r) {
          /* Statements */
          let _i = _r;
          _ifTrue_2(
            _greaterThanSign_2(_lead, _n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_self);
            }, []),
          );
          _whileTrue_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _isZero_1(_at_2(_at_2(_self, _i), _lead));
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              _i = _plusSign_2(_i, 1n);
              return _ifTrue_2(
                _greaterThanSign_2(_i, _m),
                sl.annotateFunction(function () {
                  /* Statements */
                  _i = _r;
                  _lead = _plusSign_2(_lead, 1n);
                  return _ifTrue_2(
                    _greaterThanSign_2(_lead, _n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _return_1(_self);
                    }, []),
                  );
                }, []),
              );
            }, []),
          );
          _swapWithInPlace_3(_self, _i, _r);
          let _d = _at_2(_at_2(_self, _r), _lead);
          _ifTrue_2(
            _greaterThanSign_2(
              _abs_1(_d),
              _times_2(1.0, _power_2(10.0, -10.0)),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _collectInPlace_2(
                _at_2(_self, _r),
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _solidus_2(_each, _d);
                }, ["each"]),
              );
            }, []),
          );
          _toDo_3(
            1n,
            _m,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _ifTrue_2(
                _exclamationMarkEqualsSign_2(_i, _r),
                sl.annotateFunction(function () {
                  /* Statements */
                  let _e = _at_2(_at_2(_self, _i), _lead);
                  return _toDo_3(
                    1n,
                    _n,
                    sl.annotateFunction(function (_c) {
                      /* Statements */
                      return _putInPlace_3(
                        _at_2(_self, _i),
                        _c,
                        _hyphenMinus_2(
                          _at_2(_at_2(_self, _i), _c),
                          _asterisk_2(_at_2(_at_2(_self, _r), _c), _e),
                        ),
                      );
                    }, ["c"]),
                  );
                }, []),
              );
            }, ["i"]),
          );
          return _lead = _plusSign_2(_lead, 1n);
        }, ["r"]),
      );
      return _self;
    }, ["return/1"]));
  }, ["self"]),
], [
  ["rowCatenate"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IGsgPSBzZWxmLmZpcnN0LnNpemU7CgkJbGV0IGFuc3dlciA9IFtdOwoJCTEudG9EbyhrKSB7IDppIHwKCQkJbGV0IHJvdyA9IFtdOwoJCQkxLnRvRG8obikgeyA6aiB8CgkJCQlyb3cuYWRkQWxsIShzZWxmW2pdW2ldKQoJCQl9OwoJCQlhbnN3ZXIuYWRkIShyb3cpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _k = _size_1(_first_1(_self));
    let _answer = [];
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _row = [];
        _toDo_3(
          1n,
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _addAllInPlace_2(_row, _at_2(_at_2(_self, _j), _i));
          }, ["j"]),
        );
        return _addInPlace_2(_answer, _row);
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["rowReduce"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWVwQ29weS5yZWR1Y2VkUm93RWNoZWxvbkZvcm0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reducedRowEchelonForm_1(_deepCopy_1(_self));
  }, ["self"]),
], [
  ["singularValueDecomposition"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt1LCBxLCB2XSA9IEZsb2F0KHNlbGYpLnNpbmd1bGFyVmFsdWVEZWNvbXBvc2l0aW9uR29sdWJSZWluc2NoOwoJCWxldCBzID0gcS5kaWFnb25hbE1hdHJpeCgwLCBzZWxmLnNoYXBlKTsKCQlbdSwgcywgdl0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar27 = _assertIsOfSize_2(
      _singularValueDecompositionGolubReinsch_1(_Float_1(_self)),
      3n,
    );
    let _u = _at_2(__SplVar27, 1n);
    let _q = _at_2(__SplVar27, 2n);
    let _v = _at_2(__SplVar27, 3n);
    let _s = _diagonalMatrix_3(_q, 0n, _shape_1(_self));
    return [_u, _s, _v];
  }, ["self"]),
], [
  ["singularValueDecompositionGolubReinsch"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlsZXQgYSA9IF9zZWxmCgkJLyogaHR0cHM6Ly9naXRodWIuY29tL2Rhbmlsb3NhbHZhdGkvc3ZkLWpzICovCgkJLy8gRGVmaW5lIGRlZmF1bHQgcGFyYW1ldGVycwoJCWxldCB3aXRodSA9IHRydWUgLy8gJ2YnCgkJbGV0IHdpdGh2ID0gdHJ1ZQoJCWxldCBlcHMgPSBNYXRoLnBvdygyLCAtNTIpCgkJbGV0IHRvbCA9IDFlLTY0IC8gZXBzCgkJLy8gSG91c2Vob2xkZXJzIHJlZHVjdGlvbiB0byBiaWRpYWdvbmFsIGZvcm0KCQljb25zdCBuID0gYVswXS5sZW5ndGgKCQljb25zdCBtID0gYS5sZW5ndGgKCQlpZiAobSA8IG4pIHsKCQkJdGhyb3cgbmV3IFR5cGVFcnJvcignSW52YWxpZCBtYXRyaXg6IG0gPCBuJykKCQl9CgkJbGV0IGksIGosIGssIGwsIGwxLCBjLCBmLCBnLCBoLCBzLCB4LCB5LCB6CgkJZyA9IDAKCQl4ID0gMAoJCWNvbnN0IGUgPSBbXQoJCWNvbnN0IHUgPSBbXQoJCWNvbnN0IHYgPSBbXQoJCWNvbnN0IG1Pck4gPSAod2l0aHUgPT09ICdmJykgPyBtIDogbgoJCS8vIEluaXRpYWxpemUgdQoJCWZvciAoaSA9IDA7IGkgPCBtOyBpKyspIHsKCQkJdVtpXSA9IG5ldyBBcnJheShtT3JOKS5maWxsKDApCgkJfQoJCS8vIEluaXRpYWxpemUgdgoJCWZvciAoaSA9IDA7IGkgPCBuOyBpKyspIHsKCQkJdltpXSA9IG5ldyBBcnJheShuKS5maWxsKDApCgkJfQoJCS8vIEluaXRpYWxpemUgcQoJCWNvbnN0IHEgPSBuZXcgQXJyYXkobikuZmlsbCgwKQoJCS8vIENvcHkgYXJyYXkgYSBpbiB1CgkJZm9yIChpID0gMDsgaSA8IG07IGkrKykgewoJCQlmb3IgKGogPSAwOyBqIDwgbjsgaisrKSB7CgkJCQl1W2ldW2pdID0gYVtpXVtqXQoJCQl9CgkJfQoJCWZvciAoaSA9IDA7IGkgPCBuOyBpKyspIHsKCQkJZVtpXSA9IGcKCQkJcyA9IDAKCQkJbCA9IGkgKyAxCgkJCWZvciAoaiA9IGk7IGogPCBtOyBqKyspIHsKCQkJCXMgKz0gTWF0aC5wb3codVtqXVtpXSwgMikKCQkJfQoJCQlpZiAocyA8IHRvbCkgewoJCQkJZyA9IDAKCQkJfSBlbHNlIHsKCQkJCWYgPSB1W2ldW2ldCgkJCQlnID0gZiA8IDAgPyBNYXRoLnNxcnQocykgOiAtTWF0aC5zcXJ0KHMpCgkJCQloID0gZiAqIGcgLSBzCgkJCQl1W2ldW2ldID0gZiAtIGcKCQkJCWZvciAoaiA9IGw7IGogPCBuOyBqKyspIHsKCQkJCQlzID0gMAoJCQkJCWZvciAoayA9IGk7IGsgPCBtOyBrKyspIHsKCQkJCQkJcyArPSB1W2tdW2ldICogdVtrXVtqXQoJCQkJCX0KCQkJCQlmID0gcyAvIGgKCQkJCQlmb3IgKGsgPSBpOyBrIDwgbTsgaysrKSB7CgkJCQkJCXVba11bal0gPSB1W2tdW2pdICsgZiAqIHVba11baV0KCQkJCQl9CgkJCQl9CgkJCX0KCQkJcVtpXSA9IGcKCQkJcyA9IDAKCQkJZm9yIChqID0gbDsgaiA8IG47IGorKykgewoJCQkJcyArPSBNYXRoLnBvdyh1W2ldW2pdLCAyKQoJCQl9CgkJCWlmIChzIDwgdG9sKSB7CgkJCQlnID0gMAoJCQl9IGVsc2UgewoJCQkJZiA9IHVbaV1baSArIDFdCgkJCQlnID0gZiA8IDAgPyBNYXRoLnNxcnQocykgOiAtTWF0aC5zcXJ0KHMpCgkJCQloID0gZiAqIGcgLSBzCgkJCQl1W2ldW2kgKyAxXSA9IGYgLSBnCgkJCQlmb3IgKGogPSBsOyBqIDwgbjsgaisrKSB7CgkJCQkJZVtqXSA9IHVbaV1bal0gLyBoCgkJCQl9CgkJCQlmb3IgKGogPSBsOyBqIDwgbTsgaisrKSB7CgkJCQkJcyA9IDAKCQkJCQlmb3IgKGsgPSBsOyBrIDwgbjsgaysrKSB7CgkJCQkJCXMgKz0gdVtqXVtrXSAqIHVbaV1ba10KCQkJCQl9CgkJCQkJZm9yIChrID0gbDsgayA8IG47IGsrKykgewoJCQkJCQl1W2pdW2tdID0gdVtqXVtrXSArIHMgKiBlW2tdCgkJCQkJfQoJCQkJfQoJCQl9CgkJCXkgPSBNYXRoLmFicyhxW2ldKSArIE1hdGguYWJzKGVbaV0pCgkJCWlmICh5ID4geCkgewoJCQkJeCA9IHkKCQkJfQoJCX0KCQkvLyBBY2N1bXVsYXRpb24gb2YgcmlnaHQtaGFuZCB0cmFuc2Zvcm1hdGlvbnMKCQlpZiAod2l0aHYpIHsKCQkJZm9yIChpID0gbiAtIDE7IGkgPj0gMDsgaS0tKSB7CgkJCQlpZiAoZyAhPT0gMCkgewoJCQkJCWggPSB1W2ldW2kgKyAxXSAqIGcKCQkJCQlmb3IgKGogPSBsOyBqIDwgbjsgaisrKSB7CgkJCQkJCXZbal1baV0gPSB1W2ldW2pdIC8gaAoJCQkJCX0KCQkJCQlmb3IgKGogPSBsOyBqIDwgbjsgaisrKSB7CgkJCQkJCXMgPSAwCgkJCQkJCWZvciAoayA9IGw7IGsgPCBuOyBrKyspIHsKCQkJCQkJCXMgKz0gdVtpXVtrXSAqIHZba11bal0KCQkJCQkJfQoJCQkJCQlmb3IgKGsgPSBsOyBrIDwgbjsgaysrKSB7CgkJCQkJCQl2W2tdW2pdID0gdltrXVtqXSArIHMgKiB2W2tdW2ldCgkJCQkJCX0KCQkJCQl9CgkJCQl9CgkJCQlmb3IgKGogPSBsOyBqIDwgbjsgaisrKSB7CgkJCQkJdltpXVtqXSA9IDAKCQkJCQl2W2pdW2ldID0gMAoJCQkJfQoJCQkJdltpXVtpXSA9IDEKCQkJCWcgPSBlW2ldCgkJCQlsID0gaQoJCQl9CgkJfQoJCS8vIEFjY3VtdWxhdGlvbiBvZiBsZWZ0LWhhbmQgdHJhbnNmb3JtYXRpb25zCgkJaWYgKHdpdGh1KSB7CgkJCWlmICh3aXRodSA9PT0gJ2YnKSB7CgkJCQlmb3IgKGkgPSBuOyBpIDwgbTsgaSsrKSB7CgkJCQkJZm9yIChqID0gbjsgaiA8IG07IGorKykgewoJCQkJCQl1W2ldW2pdID0gMAoJCQkJCX0KCQkJCQl1W2ldW2ldID0gMQoJCQkJfQoJCQl9CgkJCWZvciAoaSA9IG4gLSAxOyBpID49IDA7IGktLSkgewoJCQkJbCA9IGkgKyAxCgkJCQlnID0gcVtpXQoJCQkJZm9yIChqID0gbDsgaiA8IG1Pck47IGorKykgewoJCQkJCXVbaV1bal0gPSAwCgkJCQl9CgkJCQlpZiAoZyAhPT0gMCkgewoJCQkJCWggPSB1W2ldW2ldICogZwoJCQkJCWZvciAoaiA9IGw7IGogPCBtT3JOOyBqKyspIHsKCQkJCQkJcyA9IDAKCQkJCQkJZm9yIChrID0gbDsgayA8IG07IGsrKykgewoJCQkJCQkJcyArPSB1W2tdW2ldICogdVtrXVtqXQoJCQkJCQl9CgkJCQkJCWYgPSBzIC8gaAoJCQkJCQlmb3IgKGsgPSBpOyBrIDwgbTsgaysrKSB7CgkJCQkJCQl1W2tdW2pdID0gdVtrXVtqXSArIGYgKiB1W2tdW2ldCgkJCQkJCX0KCQkJCQl9CgkJCQkJZm9yIChqID0gaTsgaiA8IG07IGorKykgewoJCQkJCQl1W2pdW2ldID0gdVtqXVtpXSAvIGcKCQkJCQl9CgkJCQl9IGVsc2UgewoJCQkJCWZvciAoaiA9IGk7IGogPCBtOyBqKyspIHsKCQkJCQkJdVtqXVtpXSA9IDAKCQkJCQl9CgkJCQl9CgkJCQl1W2ldW2ldID0gdVtpXVtpXSArIDEKCQkJfQoJCX0KCQkvLyBEaWFnb25hbGl6YXRpb24gb2YgdGhlIGJpZGlhZ29uYWwgZm9ybQoJCWVwcyA9IGVwcyAqIHgKCQlsZXQgdGVzdENvbnZlcmdlbmNlCgkJZm9yIChrID0gbiAtIDE7IGsgPj0gMDsgay0tKSB7CgkJCWZvciAobGV0IGl0ZXJhdGlvbiA9IDA7IGl0ZXJhdGlvbiA8IDUwOyBpdGVyYXRpb24rKykgewoJCQkJLy8gdGVzdC1mLXNwbGl0dGluZwoJCQkJdGVzdENvbnZlcmdlbmNlID0gZmFsc2UKCQkJCWZvciAobCA9IGs7IGwgPj0gMDsgbC0tKSB7CgkJCQkJaWYgKE1hdGguYWJzKGVbbF0pIDw9IGVwcykgewoJCQkJCQl0ZXN0Q29udmVyZ2VuY2UgPSB0cnVlCgkJCQkJCWJyZWFrCgkJCQkJfQoJCQkJCWlmIChNYXRoLmFicyhxW2wgLSAxXSkgPD0gZXBzKSB7CgkJCQkJCWJyZWFrCgkJCQkJfQoJCQkJfQoJCQkJaWYgKCF0ZXN0Q29udmVyZ2VuY2UpIHsgLy8gY2FuY2VsbGF0aW9uIG9mIGVbbF0gaWYgbD4wCgkJCQkJYyA9IDAKCQkJCQlzID0gMQoJCQkJCWwxID0gbCAtIDEKCQkJCQlmb3IgKGkgPSBsOyBpIDwgayArIDE7IGkrKykgewoJCQkJCQlmID0gcyAqIGVbaV0KCQkJCQkJZVtpXSA9IGMgKiBlW2ldCgkJCQkJCWlmIChNYXRoLmFicyhmKSA8PSBlcHMpIHsKCQkJCQkJCWJyZWFrIC8vIGdvdG8gdGVzdC1mLWNvbnZlcmdlbmNlCgkJCQkJCX0KCQkJCQkJZyA9IHFbaV0KCQkJCQkJcVtpXSA9IE1hdGguc3FydChmICogZiArIGcgKiBnKQoJCQkJCQloID0gcVtpXQoJCQkJCQljID0gZyAvIGgKCQkJCQkJcyA9IC1mIC8gaAoJCQkJCQlpZiAod2l0aHUpIHsKCQkJCQkJCWZvciAoaiA9IDA7IGogPCBtOyBqKyspIHsKCQkJCQkJCQl5ID0gdVtqXVtsMV0KCQkJCQkJCQl6ID0gdVtqXVtpXQoJCQkJCQkJCXVbal1bbDFdID0geSAqIGMgKyAoeiAqIHMpCgkJCQkJCQkJdVtqXVtpXSA9IC15ICogcyArICh6ICogYykKCQkJCQkJCX0KCQkJCQkJfQoJCQkJCX0KCQkJCX0KCQkJCS8vIHRlc3QgZiBjb252ZXJnZW5jZQoJCQkJeiA9IHFba10KCQkJCWlmIChsID09PSBrKSB7IC8vIGNvbnZlcmdlbmNlCgkJCQkJaWYgKHogPCAwKSB7CgkJCQkJCS8vIHFba10gaXMgbWFkZSBub24tbmVnYXRpdmUKCQkJCQkJcVtrXSA9IC16CgkJCQkJCWlmICh3aXRodikgewoJCQkJCQkJZm9yIChqID0gMDsgaiA8IG47IGorKykgewoJCQkJCQkJCXZbal1ba10gPSAtdltqXVtrXQoJCQkJCQkJfQoJCQkJCQl9CgkJCQkJfQoJCQkJCWJyZWFrIC8vIGJyZWFrIG91dCBvZiBpdGVyYXRpb24gbG9vcCBhbmQgbW92ZSBvbiB0byBuZXh0IGsgdmFsdWUKCQkJCX0KCQkJCS8vIFNoaWZ0IGZyb20gYm90dG9tIDJ4MiBtaW5vcgoJCQkJeCA9IHFbbF0KCQkJCXkgPSBxW2sgLSAxXQoJCQkJZyA9IGVbayAtIDFdCgkJCQloID0gZVtrXQoJCQkJZiA9ICgoeSAtIHopICogKHkgKyB6KSArIChnIC0gaCkgKiAoZyArIGgpKSAvICgyICogaCAqIHkpCgkJCQlnID0gTWF0aC5zcXJ0KGYgKiBmICsgMSkKCQkJCWYgPSAoKHggLSB6KSAqICh4ICsgeikgKyBoICogKHkgLyAoZiA8IDAgPyAoZiAtIGcpIDogKGYgKyBnKSkgLSBoKSkgLyB4CgkJCQkvLyBOZXh0IFFSIHRyYW5zZm9ybWF0aW9uCgkJCQljID0gMQoJCQkJcyA9IDEKCQkJCWZvciAoaSA9IGwgKyAxOyBpIDwgayArIDE7IGkrKykgewoJCQkJCWcgPSBlW2ldCgkJCQkJeSA9IHFbaV0KCQkJCQloID0gcyAqIGcKCQkJCQlnID0gYyAqIGcKCQkJCQl6ID0gTWF0aC5zcXJ0KGYgKiBmICsgaCAqIGgpCgkJCQkJZVtpIC0gMV0gPSB6CgkJCQkJYyA9IGYgLyB6CgkJCQkJcyA9IGggLyB6CgkJCQkJZiA9IHggKiBjICsgZyAqIHMKCQkJCQlnID0gLXggKiBzICsgZyAqIGMKCQkJCQloID0geSAqIHMKCQkJCQl5ID0geSAqIGMKCQkJCQlpZiAod2l0aHYpIHsKCQkJCQkJZm9yIChqID0gMDsgaiA8IG47IGorKykgewoJCQkJCQkJeCA9IHZbal1baSAtIDFdCgkJCQkJCQl6ID0gdltqXVtpXQoJCQkJCQkJdltqXVtpIC0gMV0gPSB4ICogYyArIHogKiBzCgkJCQkJCQl2W2pdW2ldID0gLXggKiBzICsgeiAqIGMKCQkJCQkJfQoJCQkJCX0KCQkJCQl6ID0gTWF0aC5zcXJ0KGYgKiBmICsgaCAqIGgpCgkJCQkJcVtpIC0gMV0gPSB6CgkJCQkJYyA9IGYgLyB6CgkJCQkJcyA9IGggLyB6CgkJCQkJZiA9IGMgKiBnICsgcyAqIHkKCQkJCQl4ID0gLXMgKiBnICsgYyAqIHkKCQkJCQlpZiAod2l0aHUpIHsKCQkJCQkJZm9yIChqID0gMDsgaiA8IG07IGorKykgewoJCQkJCQkJeSA9IHVbal1baSAtIDFdCgkJCQkJCQl6ID0gdVtqXVtpXQoJCQkJCQkJdVtqXVtpIC0gMV0gPSB5ICogYyArIHogKiBzCgkJCQkJCQl1W2pdW2ldID0gLXkgKiBzICsgeiAqIGMKCQkJCQkJfQoJCQkJCX0KCQkJCX0KCQkJCWVbbF0gPSAwCgkJCQllW2tdID0gZgoJCQkJcVtrXSA9IHgKCQkJfQoJCX0KCQkvLyBOdW1iZXIgYmVsb3cgZXBzIHNob3VsZCBiZSB6ZXJvCgkJZm9yIChpID0gMDsgaSA8IG47IGkrKykgewoJCQlpZiAocVtpXSA8IGVwcykgcVtpXSA9IDAKCQl9CgkJcmV0dXJuIFsgdSwgcSwgdiBdCgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    let a = _self;
    /* https://github.com/danilosalvati/svd-js */
    // Define default parameters
    let withu = true; // 'f'
    let withv = true;
    let eps = Math.pow(2, -52);
    let tol = 1e-64 / eps;
    // Householders reduction to bidiagonal form
    const n = a[0].length;
    const m = a.length;
    if (m < n) {
      throw new TypeError("Invalid matrix: m < n");
    }
    let i, j, k, l, l1, c, f, g, h, s, x, y, z;
    g = 0;
    x = 0;
    const e = [];
    const u = [];
    const v = [];
    const mOrN = (withu === "f") ? m : n;
    // Initialize u
    for (i = 0; i < m; i++) {
      u[i] = new Array(mOrN).fill(0);
    }
    // Initialize v
    for (i = 0; i < n; i++) {
      v[i] = new Array(n).fill(0);
    }
    // Initialize q
    const q = new Array(n).fill(0);
    // Copy array a in u
    for (i = 0; i < m; i++) {
      for (j = 0; j < n; j++) {
        u[i][j] = a[i][j];
      }
    }
    for (i = 0; i < n; i++) {
      e[i] = g;
      s = 0;
      l = i + 1;
      for (j = i; j < m; j++) {
        s += Math.pow(u[j][i], 2);
      }
      if (s < tol) {
        g = 0;
      } else {
        f = u[i][i];
        g = f < 0 ? Math.sqrt(s) : -Math.sqrt(s);
        h = f * g - s;
        u[i][i] = f - g;
        for (j = l; j < n; j++) {
          s = 0;
          for (k = i; k < m; k++) {
            s += u[k][i] * u[k][j];
          }
          f = s / h;
          for (k = i; k < m; k++) {
            u[k][j] = u[k][j] + f * u[k][i];
          }
        }
      }
      q[i] = g;
      s = 0;
      for (j = l; j < n; j++) {
        s += Math.pow(u[i][j], 2);
      }
      if (s < tol) {
        g = 0;
      } else {
        f = u[i][i + 1];
        g = f < 0 ? Math.sqrt(s) : -Math.sqrt(s);
        h = f * g - s;
        u[i][i + 1] = f - g;
        for (j = l; j < n; j++) {
          e[j] = u[i][j] / h;
        }
        for (j = l; j < m; j++) {
          s = 0;
          for (k = l; k < n; k++) {
            s += u[j][k] * u[i][k];
          }
          for (k = l; k < n; k++) {
            u[j][k] = u[j][k] + s * e[k];
          }
        }
      }
      y = Math.abs(q[i]) + Math.abs(e[i]);
      if (y > x) {
        x = y;
      }
    }
    // Accumulation of right-hand transformations
    if (withv) {
      for (i = n - 1; i >= 0; i--) {
        if (g !== 0) {
          h = u[i][i + 1] * g;
          for (j = l; j < n; j++) {
            v[j][i] = u[i][j] / h;
          }
          for (j = l; j < n; j++) {
            s = 0;
            for (k = l; k < n; k++) {
              s += u[i][k] * v[k][j];
            }
            for (k = l; k < n; k++) {
              v[k][j] = v[k][j] + s * v[k][i];
            }
          }
        }
        for (j = l; j < n; j++) {
          v[i][j] = 0;
          v[j][i] = 0;
        }
        v[i][i] = 1;
        g = e[i];
        l = i;
      }
    }
    // Accumulation of left-hand transformations
    if (withu) {
      if (withu === "f") {
        for (i = n; i < m; i++) {
          for (j = n; j < m; j++) {
            u[i][j] = 0;
          }
          u[i][i] = 1;
        }
      }
      for (i = n - 1; i >= 0; i--) {
        l = i + 1;
        g = q[i];
        for (j = l; j < mOrN; j++) {
          u[i][j] = 0;
        }
        if (g !== 0) {
          h = u[i][i] * g;
          for (j = l; j < mOrN; j++) {
            s = 0;
            for (k = l; k < m; k++) {
              s += u[k][i] * u[k][j];
            }
            f = s / h;
            for (k = i; k < m; k++) {
              u[k][j] = u[k][j] + f * u[k][i];
            }
          }
          for (j = i; j < m; j++) {
            u[j][i] = u[j][i] / g;
          }
        } else {
          for (j = i; j < m; j++) {
            u[j][i] = 0;
          }
        }
        u[i][i] = u[i][i] + 1;
      }
    }
    // Diagonalization of the bidiagonal form
    eps = eps * x;
    let testConvergence;
    for (k = n - 1; k >= 0; k--) {
      for (let iteration = 0; iteration < 50; iteration++) {
        // test-f-splitting
        testConvergence = false;
        for (l = k; l >= 0; l--) {
          if (Math.abs(e[l]) <= eps) {
            testConvergence = true;
            break;
          }
          if (Math.abs(q[l - 1]) <= eps) {
            break;
          }
        }
        if (!testConvergence) { // cancellation of e[l] if l>0
          c = 0;
          s = 1;
          l1 = l - 1;
          for (i = l; i < k + 1; i++) {
            f = s * e[i];
            e[i] = c * e[i];
            if (Math.abs(f) <= eps) {
              break; // goto test-f-convergence
            }
            g = q[i];
            q[i] = Math.sqrt(f * f + g * g);
            h = q[i];
            c = g / h;
            s = -f / h;
            if (withu) {
              for (j = 0; j < m; j++) {
                y = u[j][l1];
                z = u[j][i];
                u[j][l1] = y * c + (z * s);
                u[j][i] = -y * s + (z * c);
              }
            }
          }
        }
        // test f convergence
        z = q[k];
        if (l === k) { // convergence
          if (z < 0) {
            // q[k] is made non-negative
            q[k] = -z;
            if (withv) {
              for (j = 0; j < n; j++) {
                v[j][k] = -v[j][k];
              }
            }
          }
          break; // break out of iteration loop and move on to next k value
        }
        // Shift from bottom 2x2 minor
        x = q[l];
        y = q[k - 1];
        g = e[k - 1];
        h = e[k];
        f = ((y - z) * (y + z) + (g - h) * (g + h)) / (2 * h * y);
        g = Math.sqrt(f * f + 1);
        f = ((x - z) * (x + z) + h * (y / (f < 0 ? (f - g) : (f + g)) - h)) / x;
        // Next QR transformation
        c = 1;
        s = 1;
        for (i = l + 1; i < k + 1; i++) {
          g = e[i];
          y = q[i];
          h = s * g;
          g = c * g;
          z = Math.sqrt(f * f + h * h);
          e[i - 1] = z;
          c = f / z;
          s = h / z;
          f = x * c + g * s;
          g = -x * s + g * c;
          h = y * s;
          y = y * c;
          if (withv) {
            for (j = 0; j < n; j++) {
              x = v[j][i - 1];
              z = v[j][i];
              v[j][i - 1] = x * c + z * s;
              v[j][i] = -x * s + z * c;
            }
          }
          z = Math.sqrt(f * f + h * h);
          q[i - 1] = z;
          c = f / z;
          s = h / z;
          f = c * g + s * y;
          x = -s * g + c * y;
          if (withu) {
            for (j = 0; j < m; j++) {
              y = u[j][i - 1];
              z = u[j][i];
              u[j][i - 1] = y * c + z * s;
              u[j][i] = -y * s + z * c;
            }
          }
        }
        e[l] = 0;
        e[k] = f;
        q[k] = x;
      }
    }
    // Number below eps should be zero
    for (i = 0; i < n; i++) {
      if (q[i] < eps) q[i] = 0;
    }
    return [u, q, v];
  }, ["self"]),
], [
  ["singularValueDecompositionQr"],
  ["self", "tolerance"],
  "eyA6c2VsZiA6dG9sZXJhbmNlIHwKCQlsZXQgYSA9IHNlbGY7CgkJbGV0IFttLCBuXSA9IGEuc2hhcGU7CgkJbGV0IGxvb3BNYXggPSAxMDAgKiBtLm1heChuKTsKCQlsZXQgbG9vcENvdW50ID0gMDsKCQlsZXQgdSA9IG0uaWRlbnRpdHlNYXRyaXg7CgkJbGV0IHMgPSBhLmNvbmp1Z2F0ZVRyYW5zcG9zZTsKCQlsZXQgdiA9IG4uaWRlbnRpdHlNYXRyaXg7CgkJbGV0IGVyciA9IEluZmluaXR5OwoJCXsKCQkJZXJyID4gdG9sZXJhbmNlICYgewoJCQkJbG9vcENvdW50IDwgbG9vcE1heAoJCQl9CgkJfS53aGlsZVRydWUgewoJCQlsZXQgcSA9IG5pbDsKCQkJW3EsIHNdIDo9IHFyRGVjb21wb3NpdGlvbihzLmNvbmp1Z2F0ZVRyYW5zcG9zZSk7CgkJCXUgOj0gdS5kb3QocSk7CgkJCVtxLCBzXSA6PSBxckRlY29tcG9zaXRpb24ocy5jb25qdWdhdGVUcmFuc3Bvc2UpOwoJCQl2IDo9IHYuZG90KHEpOwoJCQlsZXQgZSA9IHMuZGVlcENvcHkudXBwZXJUcmlhbmd1bGFyaXplKDEpLmNhdGVuYXRlLm5vcm07CgkJCWxldCBmID0gcy5kaWFnb25hbC5ub3JtOwoJCQllcnIgOj0gKGYgPSAwIHx8IChmID0gMSkpLmlmIHsKCQkJCTAKCQkJfSB7CgkJCQllIC8gZgoJCQl9OwoJCQlsb29wQ291bnQgOj0gbG9vcENvdW50ICsgMQoJCX07CgkJbGV0IHNzID0gcy5kaWFnb25hbDsKCQlzIDo9IFswXS5yZXNoYXBlKFttLCBuXSk7CgkJMS50b0RvKHNzLnNpemUpIHsgOm4gfAoJCQlsZXQgc3NuID0gc3Nbbl07CgkJCXNbbl1bbl0gOj0gc3NuLmFiczsKCQkJKHNzbiA8IDApLmlmVHJ1ZSB7CgkJCQkxLnRvRG8obSkgeyA6aSB8CgkJCQkJdVtpXVtuXSA6PSB1W2ldW25dLm5lZ2F0ZQoJCQkJfQoJCQl9CgkJfTsKCQlbdSwgcywgdl0KCX0=",
  sl.annotateFunction(function (_self, _tolerance) {
    /* Statements */
    let _a = _self;
    let __SplVar28 = _assertIsOfSize_2(_shape_1(_a), 2n);
    let _m = _at_2(__SplVar28, 1n);
    let _n = _at_2(__SplVar28, 2n);
    let _loopMax = _asterisk_2(100n, _max_2(_m, _n));
    let _loopCount = 0n;
    let _u = _identityMatrix_1(_m);
    let _s = _conjugateTranspose_1(_a);
    let _v = _identityMatrix_1(_n);
    let _err = Infinity;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_err, _tolerance),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_loopCount, _loopMax);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _q = null;
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar29 = _qrDecomposition_1(_conjugateTranspose_1(_s));
          _q = _at_2(__SplVar29, 1n);
          return _s = _at_2(__SplVar29, 2n);
        }, []));
        _u = _dot_2(_u, _q);
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar30 = _qrDecomposition_1(_conjugateTranspose_1(_s));
          _q = _at_2(__SplVar30, 1n);
          return _s = _at_2(__SplVar30, 2n);
        }, []));
        _v = _dot_2(_v, _q);
        let _e = _norm_1(
          _catenate_1(_upperTriangularize_2(_deepCopy_1(_s), 1n)),
        );
        let _f = _norm_1(_diagonal_1(_s));
        _err = _if_3(
          _verticalLineVerticalLine_2(
            _equalsSign_2(_f, 0n),
            _equalsSign_2(_f, 1n),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(_e, _f);
          }, []),
        );
        return _loopCount = _plusSign_2(_loopCount, 1n);
      }, []),
    );
    let _ss = _diagonal_1(_s);
    _s = _reshape_2([0n], [_m, _n]);
    _toDo_3(
      1n,
      _size_1(_ss),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _ssn = _at_2(_ss, _n);
        _putInPlace_3(_at_2(_s, _n), _n, _abs_1(_ssn));
        return _ifTrue_2(
          _lessThanSign_2(_ssn, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _toDo_3(
              1n,
              _m,
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _putInPlace_3(
                  _at_2(_u, _i),
                  _n,
                  _negate_1(_at_2(_at_2(_u, _i), _n)),
                );
              }, ["i"]),
            );
          }, []),
        );
      }, ["n"]),
    );
    return [_u, _s, _v];
  }, ["self", "tolerance"]),
], [
  ["squareForm"],
  ["u"],
  "eyA6dSB8CgkJbGV0IGsgPSB1LnNpemU7CgkJbGV0IG0gPSAoMSArIHNxcnQoMSArICg4ICogaykpKSAvIDI7CgkJbS5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQlsZXQgbiA9IG0uTDsKCQkJbGV0IHAgPSB1LnRha2VMaXN0KChuIC0gMSkudG9CeSgwLCAtMSkpOwoJCQlsZXQgcSA9IHAuY29sbGVjdCB7IDplYWNoIHwKCQkJCWVhY2gucGFkTGVmdChbbl0sIDApCgkJCX07CgkJCTIudG9EbyhuKSB7IDppIHwKCQkJCTEudG9EbyhpIC0gMSkgeyA6aiB8CgkJCQkJcVtpXVtqXSA6PSBxW2pdW2ldCgkJCQl9CgkJCX07CgkJCXEKCQl9IHsKCQkJdS5lcnJvcignc3F1YXJlRm9ybTogaW52YWxpZCB2ZWN0b3InKQoJCX0KCX0=",
  sl.annotateFunction(function (_u) {
    /* Statements */
    let _k = _size_1(_u);
    let _m = _solidus_2(
      _plusSign_2(1n, _sqrt_1(_plusSign_2(1n, _asterisk_2(8n, _k)))),
      2n,
    );
    return _if_3(
      _isIntegerValuedNumber_1(_m),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _L_1(_m);
        let _p = _takeList_2(_u, _toBy_3(_hyphenMinus_2(_n, 1n), 0n, -1n));
        let _q = _collect_2(
          _p,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _padLeft_3(_each, [_n], 0n);
          }, ["each"]),
        );
        _toDo_3(
          2n,
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toDo_3(
              1n,
              _hyphenMinus_2(_i, 1n),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _putInPlace_3(
                  _at_2(_q, _i),
                  _j,
                  _at_2(_at_2(_q, _j), _i),
                );
              }, ["j"]),
            );
          }, ["i"]),
        );
        return _q;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_u, "squareForm: invalid vector");
      }, []),
    );
  }, ["u"]),
], [
  ["svd"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaW5ndWxhclZhbHVlRGVjb21wb3NpdGlvbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _singularValueDecomposition_1(_self);
  }, ["self"]),
], [
  ["swapColumns"],
  ["self", "i", "j"],
  "eyA6c2VsZiA6aSA6aiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJMS50b0RvKG0pIHsgOmsgfAoJCQlsZXQgeCA9IHNlbGZba11baV07CgkJCXNlbGZba11baV0gOj0gc2VsZltrXVtqXTsKCQkJc2VsZltrXVtqXSA6PSB4CgkJfTsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _i, _j) {
    /* Statements */
    let __SplVar31 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar31, 1n);
    let _n = _at_2(__SplVar31, 2n);
    _toDo_3(
      1n,
      _m,
      sl.annotateFunction(function (_k) {
        /* Statements */
        let _x = _at_2(_at_2(_self, _k), _i);
        _putInPlace_3(_at_2(_self, _k), _i, _at_2(_at_2(_self, _k), _j));
        return _putInPlace_3(_at_2(_self, _k), _j, _x);
      }, ["k"]),
    );
    return _self;
  }, ["self", "i", "j"]),
], [
  ["swapRows"],
  ["self", "i", "j"],
  "eyA6c2VsZiA6aSA6aiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJc2VsZi5zd2FwV2l0aCEoaSwgaikKCX0=",
  sl.annotateFunction(function (_self, _i, _j) {
    /* Statements */
    let __SplVar32 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar32, 1n);
    let _n = _at_2(__SplVar32, 2n);
    return _swapWithInPlace_3(_self, _i, _j);
  }, ["self", "i", "j"]),
], [
  ["sylvesterMatrix"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJbGV0IG0gPSBwLnNpemUgLSAxTDsKCQlsZXQgbiA9IHEuc2l6ZSAtIDFMOwoJCWxldCBkID0gbSArIG47CgkJbGV0IHggPSBkIC0gbSAtIDFMOwoJCWxldCB5ID0gZCAtIG4gLSAxTDsKCQlsZXQgYSA9IHAucmV2ZXJzZSArKyBMaXN0KHgsIDBMKTsKCQlsZXQgYiA9IHEucmV2ZXJzZSArKyBMaXN0KHksIDBMKTsKCQlbCgkJCTBMLnRvKHgpLmNvbGxlY3QgeyA6aSB8IGEucm90YXRlUmlnaHQoaSkgfSwKCQkJMEwudG8oeSkuY29sbGVjdCB7IDppIHwgYi5yb3RhdGVSaWdodChpKSB9CgkJXS5jYXRlbmF0ZQoJfQ==",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    let _m = _hyphenMinus_2(_size_1(_p), 1n);
    let _n = _hyphenMinus_2(_size_1(_q), 1n);
    let _d = _plusSign_2(_m, _n);
    let _x = _hyphenMinus_2(_hyphenMinus_2(_d, _m), 1n);
    let _y = _hyphenMinus_2(_hyphenMinus_2(_d, _n), 1n);
    let _a = _plusSignPlusSign_2(_reverse_1(_p), _List_2(_x, 0n));
    let _b = _plusSignPlusSign_2(_reverse_1(_q), _List_2(_y, 0n));
    return _catenate_1([
      _collect_2(
        _to_2(0n, _x),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _rotateRight_2(_a, _i);
        }, ["i"]),
      ),
      _collect_2(
        _to_2(0n, _y),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _rotateRight_2(_b, _i);
        }, ["i"]),
      ),
    ]);
  }, ["p", "q"]),
], [
  ["thomasAlgorithm"],
  ["a", "b", "c", "d", "x", "n"],
  "eyA6YSBGbG9hdFZlY3RvciA6YiBGbG9hdFZlY3RvciA6YyBGbG9hdFZlY3RvciA6ZCBGbG9hdFZlY3RvciA6eCBMaXN0IDpuIFNtYWxsSW50ZWdlciB8CgkJdW5jaGVja2VkVGhvbWFzQWxnb3JpdGhtKGEsIGIsIGMsIGQsIHgsIG4pOwoJCXgKCX0=",
  sl.annotateFunction(function (_a, _b, _c, _d, _x, _n) {
    /* Statements */
    _a = _FloatVector_1(_a);
    _b = _FloatVector_1(_b);
    _c = _FloatVector_1(_c);
    _d = _FloatVector_1(_d);
    _x = _List_1(_x);
    _n = _SmallInteger_1(_n);
    _uncheckedThomasAlgorithm_6(_a, _b, _c, _d, _x, _n);
    return _x;
  }, ["a", "b", "c", "d", "x", "n"]),
], [
  ["thomasAlgorithm"],
  ["a", "b", "c", "d"],
  "eyA6YSA6YiA6YyA6ZCB8CgkJbGV0IG4gPSBhLnNpemU7CgkJdGhvbWFzQWxnb3JpdGhtKGEsIGIsIGMsIGQsIExpc3QobiwgbmlsKSwgbikKCX0=",
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Statements */
    let _n = _size_1(_a);
    return _thomasAlgorithm_6(_a, _b, _c, _d, _List_2(_n, null), _n);
  }, ["a", "b", "c", "d"]),
], [
  ["toeplitzMatrix"],
  ["c", "r"],
  "eyA6YyA6ciB8CgkJeyA6aSA6aiB8CgkJCShpID49IGopLmlmIHsKCQkJCWNbaSAtIGogKyAxXQoJCQl9IHsKCQkJCXJbaiAtIGkgKyAxXQoJCQl9CgkJfS50YWJsZSgxLnRvKHIuc2l6ZSksIDEudG8oYy5zaXplKSkKCX0=",
  sl.annotateFunction(function (_c, _r) {
    /* Statements */
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _if_3(
          _greaterThanSignEqualsSign_2(_i, _j),
          sl.annotateFunction(function () {
            /* Statements */
            return _at_2(_c, _plusSign_2(_hyphenMinus_2(_i, _j), 1n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _at_2(_r, _plusSign_2(_hyphenMinus_2(_j, _i), 1n));
          }, []),
        );
      }, ["i", "j"]),
      _to_2(1n, _size_1(_r)),
      _to_2(1n, _size_1(_c)),
    );
  }, ["c", "r"]),
], [
  ["trace"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaXNWZWN0b3IuaWYgewoJCQlhRnVuY3Rpb24oc2VsZikKCQl9IHsKCQkJc2VsZi5pc0FycmF5LmlmIHsKCQkJCWxldCByYW5rID0gc2VsZi5yYW5rOwoJCQkJbGV0IGxpbWl0ID0gc2VsZi5zaGFwZS5taW47CgkJCQlhRnVuY3Rpb24oCgkJCQkJMS50byhsaW1pdCkuY29sbGVjdCB7IDplYWNoIHwKCQkJCQkJc2VsZi5hdFBhdGgoTGlzdChyYW5rLCBlYWNoKSkKCQkJCQl9CgkJCQkpCgkJCX0gewoJCQkJc2VsZi5lcnJvcignTGlzdD4+dHJhY2U6IG5vdCBhbiBBcnJheScpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isArray_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            let _rank = _rank_1(_self);
            let _limit = _min_1(_shape_1(_self));
            return _aFunction_1(
              _collect_2(
                _to_2(1n, _limit),
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _atPath_2(_self, _List_2(_rank, _each));
                }, ["each"]),
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "List>>trace: not an Array");
          }, []),
        );
      }, []),
    );
  }, ["self", "aFunction/1"]),
], [
  ["trace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmFjZShzdW0vMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _trace_2(_self, _sum_1);
  }, ["self"]),
], [
  ["uncheckedHeldKarpAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBkaXN0ID0gX3NlbGY7CgkJY29uc3QgbiA9IGRpc3QubGVuZ3RoOwoJCWNvbnN0IHN1YnNldENvdW50ID0gMSA8PCBuOwoJCWNvbnN0IGRwID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogc3Vic2V0Q291bnQgfSwgKCkgPT4gQXJyYXkobikuZmlsbChJbmZpbml0eSkpOwoJCWNvbnN0IHBhcmVudCA9IEFycmF5LmZyb20oeyBsZW5ndGg6IHN1YnNldENvdW50IH0sICgpID0+IEFycmF5KG4pLmZpbGwoLTEpKTsKCQlkcFsxXVswXSA9IDA7CgkJZm9yIChsZXQgbWFzayA9IDE7IG1hc2sgPCBzdWJzZXRDb3VudDsgbWFzaysrKSB7CgkJCWlmICgobWFzayAmIDEpID09PSAwKSB7CgkJCQljb250aW51ZTsKCQkJfQoJCQlmb3IgKGxldCBqID0gMTsgaiA8IG47IGorKykgewoJCQkJaWYgKChtYXNrICYgKDEgPDwgaikpID09PSAwKSB7CgkJCQkJY29udGludWU7CgkJCQl9CgkJCQljb25zdCBwcmV2TWFzayA9IG1hc2sgXiAoMSA8PCBqKTsKCQkJCWZvciAobGV0IGsgPSAwOyBrIDwgbjsgaysrKSB7CgkJCQkJaWYgKChwcmV2TWFzayAmICgxIDw8IGspKSA9PT0gMCkgewoJCQkJCQljb250aW51ZTsKCQkJCQl9CgkJCQkJY29uc3QgY29zdCA9IGRwW3ByZXZNYXNrXVtrXSArIGRpc3Rba11bal07CgkJCQkJaWYgKGNvc3QgPCBkcFttYXNrXVtqXSkgewoJCQkJCQlkcFttYXNrXVtqXSA9IGNvc3Q7CgkJCQkJCXBhcmVudFttYXNrXVtqXSA9IGs7CgkJCQkJfQoJCQkJfQoJCQl9CgkJfQoJCWNvbnN0IGZ1bGxNYXNrID0gc3Vic2V0Q291bnQgLSAxOwoJCWxldCBtaW5Db3N0ID0gSW5maW5pdHk7CgkJbGV0IGxhc3RDaXR5ID0gMDsKCQlmb3IgKGxldCBqID0gMTsgaiA8IG47IGorKykgewoJCQljb25zdCBjb3N0ID0gZHBbZnVsbE1hc2tdW2pdICsgZGlzdFtqXVswXTsKCQkJaWYgKGNvc3QgPCBtaW5Db3N0KSB7CgkJCQltaW5Db3N0ID0gY29zdDsKCQkJCWxhc3RDaXR5ID0gajsKCQkJfQoJCX0KCQljb25zdCB0b3VyID0gW107CgkJbGV0IG1hc2sgPSBmdWxsTWFzazsKCQlsZXQgY3VyciA9IGxhc3RDaXR5OwoJCXdoaWxlIChjdXJyICE9PSAwKSB7CgkJCXRvdXIucHVzaChjdXJyICsgMSk7CgkJCWNvbnN0IHAgPSBwYXJlbnRbbWFza11bY3Vycl07CgkJCW1hc2sgXj0gMSA8PCBjdXJyOwoJCQljdXJyID0gcDsKCQl9CgkJdG91ci5wdXNoKDEpOwoJCXRvdXIucmV2ZXJzZSgpOwoJCXRvdXIucHVzaCgxKTsKCQlyZXR1cm4gW21pbkNvc3QsIHRvdXJdOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const dist = _self;
    const n = dist.length;
    const subsetCount = 1 << n;
    const dp = Array.from(
      { length: subsetCount },
      () => Array(n).fill(Infinity),
    );
    const parent = Array.from({ length: subsetCount }, () => Array(n).fill(-1));
    dp[1][0] = 0;
    for (let mask = 1; mask < subsetCount; mask++) {
      if ((mask & 1) === 0) {
        continue;
      }
      for (let j = 1; j < n; j++) {
        if ((mask & (1 << j)) === 0) {
          continue;
        }
        const prevMask = mask ^ (1 << j);
        for (let k = 0; k < n; k++) {
          if ((prevMask & (1 << k)) === 0) {
            continue;
          }
          const cost = dp[prevMask][k] + dist[k][j];
          if (cost < dp[mask][j]) {
            dp[mask][j] = cost;
            parent[mask][j] = k;
          }
        }
      }
    }
    const fullMask = subsetCount - 1;
    let minCost = Infinity;
    let lastCity = 0;
    for (let j = 1; j < n; j++) {
      const cost = dp[fullMask][j] + dist[j][0];
      if (cost < minCost) {
        minCost = cost;
        lastCity = j;
      }
    }
    const tour = [];
    let mask = fullMask;
    let curr = lastCity;
    while (curr !== 0) {
      tour.push(curr + 1);
      const p = parent[mask][curr];
      mask ^= 1 << curr;
      curr = p;
    }
    tour.push(1);
    tour.reverse();
    tour.push(1);
    return [minCost, tour];
  }, ["self"]),
], [
  ["uncheckedKuhnMunkresAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBDID0gX3NlbGY7CgkJY29uc3QgSiA9IEMubGVuZ3RoOwoJCWlmIChKID09PSAwKSB7CgkJCXRocm93IG5ldyBFcnJvcigna3Vobk11bmtyZXNBbGdvcml0aG06IGVtcHR5IGxpc3QnKTsKCQl9CgkJY29uc3QgVyA9IENbMF0ubGVuZ3RoOwoJCWlmIChKID4gVykgewoJCQl0aHJvdyBuZXcgRXJyb3IoJ2t1aG5NdW5rcmVzQWxnb3JpdGhtOiBpbnZhbGlkIG1hdHJpeCcpOwoJCX0KCQlmdW5jdGlvbiBhcnJheU9mKGssIHopIHsKCQkJY29uc3QgYSA9IEFycmF5KGspOwoJCQlmb3IobGV0IGkgPSAwOyBpIDwgazsgaSsrKSB7CgkJCQlhW2ldID0gejsKCQkJfTsKCQkJcmV0dXJuIGE7CgkJfQoJCWNvbnN0IGpvYiA9IGFycmF5T2YoVyArIDEsIC0xKTsKCQljb25zdCB5cyA9IGFycmF5T2YoSiwgbnVsbCk7CgkJY29uc3QgeXQgPSBhcnJheU9mKFcgKyAxLCBudWxsKTsKCQljb25zdCBhbnN3ZXJzID0gW107CgkJY29uc3QgaW5mID0gSW5maW5pdHk7CgkJZm9yIChsZXQgal9jdXIgPSAwOyBqX2N1ciA8IEo7IGpfY3VyKyspIHsKCQkJbGV0IHdfY3VyID0gVzsKCQkJam9iW3dfY3VyXSA9IGpfY3VyOwoJCQljb25zdCBtaW5fdG8gPSBhcnJheU9mKFcgKyAxLCBpbmYpOwoJCQljb25zdCBwcnYgPSBhcnJheU9mKFcgKyAxLCAtMSk7CgkJCWNvbnN0IGluX1ogPSBBcnJheShXICsgMSk7CgkJCXdoaWxlIChqb2Jbd19jdXJdICE9PSAtMSkgewoJCQkJaW5fWlt3X2N1cl0gPSB0cnVlOwoJCQkJY29uc3QgaiA9IGpvYlt3X2N1cl07CgkJCQlsZXQgZGVsdGEgPSBpbmY7CgkJCQlsZXQgd19uZXh0ID0gbnVsbDsKCQkJCWZvciAobGV0IHcgPSAwOyB3IDwgVzsgdysrKSB7CgkJCQkJaWYgKCFpbl9aW3ddKSB7CgkJCQkJCWNvbnN0IGIgPSBDW2pdW3ddIC0geXNbal0gLSB5dFt3XTsKCQkJCQkJaWYgKGIgPCBtaW5fdG9bd10pIHsKCQkJCQkJCW1pbl90b1t3XSA9IGI7CgkJCQkJCQlwcnZbd10gPSB3X2N1cjsKCQkJCQkJfQoJCQkJCQlpZiAobWluX3RvW3ddIDwgZGVsdGEpIHsKCQkJCQkJCWRlbHRhID0gbWluX3RvW3ddOwoJCQkJCQkJd19uZXh0ID0gdzsKCQkJCQkJfQoJCQkJCX0KCQkJCX0KCQkJCWZvciAobGV0IHcgPSAwOyB3IDw9IFc7IHcrKykgewoJCQkJCWlmIChpbl9aW3ddKSB7CgkJCQkJCXlzW2pvYlt3XV0gKz0gZGVsdGE7CgkJCQkJCXl0W3ddIC09IGRlbHRhOwoJCQkJCX0gZWxzZSB7CgkJCQkJCW1pbl90b1t3XSAtPSBkZWx0YTsKCQkJCQl9CgkJCQl9CgkJCQl3X2N1ciA9IHdfbmV4dDsKCQkJfQoJCQlmb3IgKGxldCB3ID0gbnVsbDsgd19jdXIgIT0gVzsgd19jdXIgPSB3KSB7CgkJCQl3ID0gcHJ2W3dfY3VyXTsKCQkJCWpvYlt3X2N1cl0gPSBqb2Jbd107CgkJCX0KCQkJYW5zd2Vycy5wdXNoKC15dFtXXSk7CgkJfQoJCWZvciAobGV0IGkgPSAwOyBpIDwgVzsgaSsrKSB7CgkJCWpvYltpXSArPSAxOwoJCX0KCQlyZXR1cm4gW2Fuc3dlcnMsIGpvYi5zbGljZSgwLCBXKV07CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const C = _self;
    const J = C.length;
    if (J === 0) {
      throw new Error("kuhnMunkresAlgorithm: empty list");
    }
    const W = C[0].length;
    if (J > W) {
      throw new Error("kuhnMunkresAlgorithm: invalid matrix");
    }
    function arrayOf(k, z) {
      const a = Array(k);
      for (let i = 0; i < k; i++) {
        a[i] = z;
      }
      return a;
    }
    const job = arrayOf(W + 1, -1);
    const ys = arrayOf(J, null);
    const yt = arrayOf(W + 1, null);
    const answers = [];
    const inf = Infinity;
    for (let j_cur = 0; j_cur < J; j_cur++) {
      let w_cur = W;
      job[w_cur] = j_cur;
      const min_to = arrayOf(W + 1, inf);
      const prv = arrayOf(W + 1, -1);
      const in_Z = Array(W + 1);
      while (job[w_cur] !== -1) {
        in_Z[w_cur] = true;
        const j = job[w_cur];
        let delta = inf;
        let w_next = null;
        for (let w = 0; w < W; w++) {
          if (!in_Z[w]) {
            const b = C[j][w] - ys[j] - yt[w];
            if (b < min_to[w]) {
              min_to[w] = b;
              prv[w] = w_cur;
            }
            if (min_to[w] < delta) {
              delta = min_to[w];
              w_next = w;
            }
          }
        }
        for (let w = 0; w <= W; w++) {
          if (in_Z[w]) {
            ys[job[w]] += delta;
            yt[w] -= delta;
          } else {
            min_to[w] -= delta;
          }
        }
        w_cur = w_next;
      }
      for (let w = null; w_cur != W; w_cur = w) {
        w = prv[w_cur];
        job[w_cur] = job[w];
      }
      answers.push(-yt[W]);
    }
    for (let i = 0; i < W; i++) {
      job[i] += 1;
    }
    return [answers, job.slice(0, W)];
  }, ["self"]),
], [
  ["uncheckedThomasAlgorithm"],
  ["a", "b", "c", "d", "x", "n"],
  "eyA6YSA6YiA6YyA6ZCA6eCA6biB8CgkJPHByaW1pdGl2ZToKCQlsZXQgYSA9IF9hLCBiID0gX2IsIGMgPSBfYywgZCA9IF9kLCB4ID0gX3gsIG4gPSBfbjsKCQlmb3IgKGxldCBpID0gMTsgaSA8IG47IGkrKykgewoJCQlsZXQgbSA9IGFbaV0gLyBiW2kgLSAxXTsKCQkJYltpXSAtPSBtICogY1tpIC0gMV07CgkJCWRbaV0gLT0gbSAqIGRbaSAtIDFdOwoJCX0KCQl4W24gLSAxXSA9IGRbbiAtIDFdIC8gYltuIC0gMV07CgkJZm9yIChsZXQgaSA9IG4gLSAyOyBpID49IDA7IGktLSkgewoJCQl4W2ldID0gKGRbaV0gLSBjW2ldICogeFtpICsgMV0pIC8gYltpXTsKCQl9OwoJCXJldHVybiB4CgkJPgoJfQ==",
  sl.annotateFunction(function (_a, _b, _c, _d, _x, _n) {
    /* Primitive */
    let a = _a, b = _b, c = _c, d = _d, x = _x, n = _n;
    for (let i = 1; i < n; i++) {
      let m = a[i] / b[i - 1];
      b[i] -= m * c[i - 1];
      d[i] -= m * d[i - 1];
    }
    x[n - 1] = d[n - 1] / b[n - 1];
    for (let i = n - 2; i >= 0; i--) {
      x[i] = (d[i] - c[i] * x[i + 1]) / b[i];
    }
    return x;
  }, ["a", "b", "c", "d", "x", "n"]),
], [
  ["upperTriangularize"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJbGV0IG0gPSBzZWxmLmFzc2VydElzTWF0cml4KCdMaXN0Pj51cHBlclRyaWFuZ3VsYXJpemUnKTsKCQlsZXQgW3IsIGNdID0gbS5zaGFwZTsKCQkoMiAtIGspLnRvRG8ocikgeyA6aSB8CgkJCTEudG9EbyhpIC0gMSArIGspIHsgOmogfAoJCQkJbVtpXVtqXSA6PSAwCgkJCX0KCQl9OwoJCW0KCX0=",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    let _m = _assertIsMatrix_2(_self, "List>>upperTriangularize");
    let __SplVar33 = _assertIsOfSize_2(_shape_1(_m), 2n);
    let _r = _at_2(__SplVar33, 1n);
    let _c = _at_2(__SplVar33, 2n);
    _toDo_3(
      _hyphenMinus_2(2n, _k),
      _r,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          1n,
          _plusSign_2(_hyphenMinus_2(_i, 1n), _k),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _putInPlace_3(_at_2(_m, _i), _j, 0n);
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _m;
  }, ["self", "k"]),
], [
  ["upperTriangularize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51cHBlclRyaWFuZ3VsYXJpemUoMEwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _upperTriangularize_2(_self, 0n);
  }, ["self"]),
], [
  ["vandermondeMatrix"],
  ["x", "k"],
  "eyA6eCA6ayB8CgkJbGV0IG4gPSB4LnNpemU7CgkJbGV0IG0gPSBrIC0gMUw7CgkJeyA6aSA6aiB8CgkJCXhbaV0gXiBqCgkJfS50YWJsZSgxTC50byhuKSwgMEwudG8obSkpCgl9",
  sl.annotateFunction(function (_x, _k) {
    /* Statements */
    let _n = _size_1(_x);
    let _m = _hyphenMinus_2(_k, 1n);
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _circumflexAccent_2(_at_2(_x, _i), _j);
      }, ["i", "j"]),
      _to_2(1n, _n),
      _to_2(0n, _m),
    );
  }, ["x", "k"]),
], [
  ["vandermondeMatrix"],
  ["x"],
  "eyA6eCB8CgkJeC52YW5kZXJtb25kZU1hdHJpeCh4LnNpemUpCgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _vandermondeMatrix_2(_x, _size_1(_x));
  }, ["x"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "MatrixFunctions", [[
  ["exchangeMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtzZWxmLCBzZWxmXS56ZXJvTWF0cml4OwoJCTFMLnRvRG8oc2VsZikgeyA6ZWFjaCB8CgkJCWFuc3dlcltzZWxmIC0gZWFjaCArIDFMXVtlYWNoXSA6PSAxTAoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _zeroMatrix_1([_self, _self]);
    _toDo_3(
      1n,
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _putInPlace_3(
          _at_2(_answer, _plusSign_2(_hyphenMinus_2(_self, _each), 1n)),
          _each,
          1n,
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["hadamardMatrix"],
  ["n"],
  "eyA6biB8CgkJKG4gPSAwTCkuaWYgewoJCQlbMUxdCgkJfSB7CgkJCShuID0gMkwpLmlmIHsKCQkJCVsxTCAxTDsgMUwgLTFMXQoJCQl9IHsKCQkJCW4uaXNQb3dlck9mVHdvLmlmIHsKCQkJCQlbMUwgMUw7IDFMIC0xTF0ua3JvbmVja2VyUHJvZHVjdCgKCQkJCQkJKG4gLy8gMikuaGFkYW1hcmRNYXRyaXgKCQkJCQkpCgkJCQl9IHsKCQkJCQluLmVycm9yKCdoYWRhbWFyZE1hdHJpeDogbm90IHBvd2VyIG9mIHR3bycpCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [1n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return [[1n, 1n], [1n, -1n]];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isPowerOfTwo_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return _kroneckerProduct_2(
                  [[1n, 1n], [1n, -1n]],
                  _hadamardMatrix_1(_solidusSolidus_2(_n, 2n)),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(_n, "hadamardMatrix: not power of two");
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["hankelMatrix"],
  ["n"],
  "eyA6biB8CgkJbi5pb3RhLmhhbmtlbE1hdHJpeAoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _hankelMatrix_1(_iota_1(_n));
  }, ["n"]),
], [
  ["hilbertMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYsIHNlbGZdLmhpbGJlcnRNYXRyaXgKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hilbertMatrix_1([_self, _self]);
  }, ["self"]),
], [
  ["pascalMatrix"],
  ["n", "l"],
  "eyA6biA6bCB8CgkJbGV0IG0gPSAwTC50byhuIC0gMUwpOwoJCWwuY2FzZU9mKAoJCQlbCgkJCQknTG93ZXJUcmlhbmd1bGFyJyAtPiB7IGludGVnZXJCaW5vbWlhbC8yIH0sCgkJCQknVXBwZXJUcmlhbmd1bGFyJyAtPiB7IGludGVnZXJCaW5vbWlhbC8yLnN3YXAgfSwKCQkJCSdTeW1tZXRyaWMnIC0+IHsKCQkJCQl7IDppIDpqIHwKCQkJCQkJaW50ZWdlckJpbm9taWFsKGkgKyBqLCBqKQoJCQkJCX0KCQkJCX0KCQkJXQoJCSkudGFibGUobSwgbSkKCX0=",
  sl.annotateFunction(function (_n, _l) {
    /* Statements */
    let _m = _to_2(0n, _hyphenMinus_2(_n, 1n));
    return _table_3(
      _caseOf_2(_l, [
        _hyphenMinusGreaterThanSign_2(
          "LowerTriangular",
          sl.annotateFunction(function () {
            /* Statements */
            return _integerBinomial_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "UpperTriangular",
          sl.annotateFunction(function () {
            /* Statements */
            return _swap_1(_integerBinomial_2);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Symmetric",
          sl.annotateFunction(function () {
            /* Statements */
            return sl.annotateFunction(function (_i, _j) {
              /* Statements */
              return _integerBinomial_2(_plusSign_2(_i, _j), _j);
            }, ["i", "j"]);
          }, []),
        ),
      ]),
      _m,
      _m,
    );
  }, ["n", "l"]),
], [
  ["pascalMatrix"],
  ["n"],
  "eyA6biB8CgkJcGFzY2FsTWF0cml4KG4sICdTeW1tZXRyaWMnKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _pascalMatrix_2(_n, "Symmetric");
  }, ["n"]),
], [
  ["walshFunction"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJKDJMIF4gbikud2Fsc2hNYXRyaXguYXQobSkKCX0=",
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _at_2(_walshMatrix_1(_circumflexAccent_2(2n, _n)), _m);
  }, ["n", "m"]),
], [
  ["walshMatrix"],
  ["n"],
  "eyA6biB8CgkJbGV0IGggPSBuLmhhZGFtYXJkTWF0cml4OwoJCWxldCB6ID0gaC5jb2xsZWN0KHplcm9Dcm9zc2luZ0NvdW50LzEpOwoJCWxldCBwID0gei5vcmRlcmluZzsKCQloLmF0QWxsKHApCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _h = _hadamardMatrix_1(_n);
    let _z = _collect_2(_h, _zeroCrossingCount_1);
    let _p = _ordering_1(_z);
    return _atAll_2(_h, _p);
  }, ["n"]),
]]);
_declareMethodList_3(["@Number"], "MatrixFunctions", [[
  ["reflectionMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSAyLjAgKiBzZWxmOwoJCVsKCQkJW24uY29zLCBuLnNpbl0sCgkJCVtuLnNpbiwgbi5jb3MubmVnYXRlXQoJCV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _asterisk_2(2.0, _self);
    return [[_cos_1(_n), _sin_1(_n)], [_sin_1(_n), _negate_1(_cos_1(_n))]];
  }, ["self"]),
], [
  ["rotationMatrix"],
  ["self", "vector"],
  "eyA6c2VsZiA6dmVjdG9yIHwKCQl2ZWN0b3IuY2FzZU9mKAoJCQlbCgkJCQlbMS4wIDAuMCAwLjBdIC0+IHsKCQkJCQlbCgkJCQkJCVsxLjAsIDAuMCwgMC4wXSwKCQkJCQkJWzAuMCwgc2VsZi5jb3MsIDAuMCAtIHNlbGYuc2luXSwKCQkJCQkJWzAuMCwgc2VsZi5zaW4sIHNlbGYuY29zXQoJCQkJCV0KCQkJCX0sCgkJCQlbMC4wIDEuMCAwLjBdIC0+IHsKCQkJCQlbCgkJCQkJCVtzZWxmLmNvcywgMC4wLCBzZWxmLnNpbl0sCgkJCQkJCVswLjAsIDEuMCwgMC4wXSwKCQkJCQkJWzAuMCAtIHNlbGYuc2luLCAwLjAsIHNlbGYuY29zXQoJCQkJCV0KCQkJCX0sCgkJCQlbMC4wIDAuMCAxLjBdIC0+IHsKCQkJCQlbCgkJCQkJCVtzZWxmLmNvcywgMC4wIC0gc2VsZi5zaW4sIDAuMF0sCgkJCQkJCVtzZWxmLnNpbiwgc2VsZi5jb3MsIDAuMF0sCgkJCQkJCVswLjAsIDAuMCwgMS4wXQoJCQkJCV0KCQkJCX0KCQkJXQoJCSkgewoJCQlzZWxmLmVycm9yKCdyb3RhdGlvbk1hdHJpeDogdmVjdG9yIG5vdCBheGlzIGFsaWduZWQnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _vector) {
    /* Statements */
    return _caseOf_3(
      _vector,
      [
        _hyphenMinusGreaterThanSign_2(
          [1.0, 0.0, 0.0],
          sl.annotateFunction(function () {
            /* Statements */
            return [[1.0, 0.0, 0.0], [
              0.0,
              _cos_1(_self),
              _hyphenMinus_2(0.0, _sin_1(_self)),
            ], [0.0, _sin_1(_self), _cos_1(_self)]];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          [0.0, 1.0, 0.0],
          sl.annotateFunction(function () {
            /* Statements */
            return [[_cos_1(_self), 0.0, _sin_1(_self)], [0.0, 1.0, 0.0], [
              _hyphenMinus_2(0.0, _sin_1(_self)),
              0.0,
              _cos_1(_self),
            ]];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          [0.0, 0.0, 1.0],
          sl.annotateFunction(function () {
            /* Statements */
            return [[_cos_1(_self), _hyphenMinus_2(0.0, _sin_1(_self)), 0.0], [
              _sin_1(_self),
              _cos_1(_self),
              0.0,
            ], [0.0, 0.0, 1.0]];
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "rotationMatrix: vector not axis aligned");
      }, []),
    );
  }, ["self", "vector"]),
], [
  ["rotationMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlbc2VsZi5jb3MsIHNlbGYuc2luLm5lZ2F0ZV0sCgkJCVtzZWxmLnNpbiwgc2VsZi5jb3NdCgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [[_cos_1(_self), _negate_1(_sin_1(_self))], [
      _sin_1(_self),
      _cos_1(_self),
    ]];
  }, ["self"]),
]]);
