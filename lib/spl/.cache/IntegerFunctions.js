/*  Requires: List String  */

_declareMethodList_3(["Integer", "@SmallInteger"], "IntegerFunctions", [[
  ["additivePersistence"],
  ["x", "b"],
  "eyA6eCA6YiB8CgkJeC5kaWdpdGFsUm9vdFNldChiLCBzdW0vMSkuc2Vjb25kLnNpemUgLSAxTAoJfQ==",
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _hyphenMinus_2(
      _size_1(_second_1(_digitalRootSet_3(_x, _b, _sum_1))),
      1n,
    );
  }, ["x", "b"]),
], [
  ["aliquotSum"],
  ["n"],
  "eyA6biB8CgkJbi5kaXZpc29ycy5hbGxCdXRMYXN0LnN1bQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_1(_allButLast_1(_divisors_1(_n)));
  }, ["n"]),
], [
  ["alternatingBitSum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyRGlnaXRzKDJMKQoJCS5yZXZlcnNlCgkJLmFsdGVybmF0aW5nU3VtCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _alternatingSum_1(_reverse_1(_integerDigits_2(_self, 2n)));
  }, ["self"]),
], [
  ["amusicalPermutation"],
  ["n"],
  "eyA6biB8CgkJbi5pc0V2ZW4uaWYgewoJCQkzTCAqIG4gLy8gMkwKCQl9IHsKCQkJKDNMICogbiArIDJMKSAvLyA0TAoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_asterisk_2(3n, _n), 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_plusSign_2(_asterisk_2(3n, _n), 2n), 4n);
      }, []),
    );
  }, ["n"]),
], [
  ["antiDivisors"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuIC0gMUw7CgkJMkwudG8obSkuc2VsZWN0IHsgOnggfAoJCQkoKG4gJSB4KSAtICh4IC8gMkwpKS5hYnMgPCAxTAoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _hyphenMinus_2(_n, 1n);
    return _select_2(
      _to_2(2n, _m),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _lessThanSign_2(
          _abs_1(_hyphenMinus_2(_percentSign_2(_n, _x), _solidus_2(_x, 2n))),
          1n,
        );
      }, ["x"]),
    );
  }, ["n"]),
], [
  ["antiDivisorsClassSum"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuIC0gMUw7CgkJMkwudG8obSkuc3VtIHsgOmQgfAoJCQlsZXQgYSA9IG4gJSBkOwoJCQlsZXQgYiA9IChkIC0gMUwpIC8gMkw7CgkJCWxldCBjID0gKGQgKyAxTCkgLyAyTDsKCQkJWwoJCQkJeyBhID0gYiB9IC0+IHsgLTFMIH0sCgkJCQl7IGEgPSBjIH0gLT4geyAxTCB9LAoJCQkJeyB0cnVlIH0gLT4geyAwTCB9CgkJCV0ud2hpY2gKCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _hyphenMinus_2(_n, 1n);
    return _sum_2(
      _to_2(2n, _m),
      sl.annotateFunction(function (_d) {
        /* Statements */
        let _a = _percentSign_2(_n, _d);
        let _b = _solidus_2(_hyphenMinus_2(_d, 1n), 2n);
        let _c = _solidus_2(_plusSign_2(_d, 1n), 2n);
        return _which_1([
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_a, _b);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return -1n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_a, _c);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return true;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          ),
        ]);
      }, ["d"]),
    );
  }, ["n"]),
], [
  ["assertIsNonNegativeInteger"],
  ["self", "origin"],
  "eyA6c2VsZiA6b3JpZ2luIHwKCQlzZWxmLmlzTm9uTmVnYXRpdmVJbnRlZ2VyLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmVycm9yKCdOZWdhdGl2ZSBpbnRlZ2VyJywgW29yaWdpbl0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _origin) {
    /* Statements */
    return _if_3(
      _isNonNegativeInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Negative integer", [_origin]);
      }, []),
    );
  }, ["self", "origin"]),
], [
  ["assertIsPositiveInteger"],
  ["self", "origin"],
  "eyA6c2VsZiA6b3JpZ2luIHwKCQlzZWxmLmlzUG9zaXRpdmVJbnRlZ2VyLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmVycm9yKCdOb3QgYSBwb3NpdGl2ZSBpbnRlZ2VyJywgW29yaWdpbl0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _origin) {
    /* Statements */
    return _if_3(
      _isPositiveInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Not a positive integer", [_origin]);
      }, []),
    );
  }, ["self", "origin"]),
], [
  ["assertIsPositiveOddInteger"],
  ["self", "origin"],
  "eyA6c2VsZiA6b3JpZ2luIHwKCQlzZWxmLmlzUG9zaXRpdmVPZGRJbnRlZ2VyLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmVycm9yKCdOb3QgYSBwb3NpdGl2ZSBvZGQgaW50ZWdlcicsIFtvcmlnaW5dKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _origin) {
    /* Statements */
    return _if_3(
      _isPositiveOddInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Not a positive odd integer", [_origin]);
      }, []),
    );
  }, ["self", "origin"]),
], [
  ["balancedTernaryDigits"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYgPSB7IDpuIHwKCQkJKG4gPSAwTCkuaWYgewoJCQkJW10KCQkJfSB7CgkJCQkobiAlIDNMKS5jYXNlT2YoCgkJCQkJWwoJCQkJCQkwTCAtPiB7IFswTF0gKysgZihuIC8vIDNMKSB9LAoJCQkJCQkxTCAtPiB7IFsxTF0gKysgZihuIC8vIDNMKSB9LAoJCQkJCQkyTCAtPiB7IFstMUxdICsrIGYoKG4gKyAxTCkgLy8gM0wpIH0KCQkJCQldCgkJCQkpCgkJCX0KCQl9OwoJCWYoc2VsZikucmV2ZXJzZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_n, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return [];
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _caseOf_2(_percentSign_2(_n, 3n), [
            _hyphenMinusGreaterThanSign_2(
              0n,
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSignPlusSign_2(
                  [0n],
                  _f_1(_solidusSolidus_2(_n, 3n)),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSignPlusSign_2(
                  [1n],
                  _f_1(_solidusSolidus_2(_n, 3n)),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              2n,
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSignPlusSign_2(
                  [-1n],
                  _f_1(_solidusSolidus_2(_plusSign_2(_n, 1n), 3n)),
                );
              }, []),
            ),
          ]);
        }, []),
      );
    }, ["n"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _reverse_1(_f_1(_self));
  }, ["self"]),
], [
  ["bernsteinBasis"],
  ["d", "n", "x"],
  "eyA6ZCA6biA6eCB8CgkJeCA6PSB4LmNsaXAoMEwsIDFMKTsKCQlkLmJpbm9taWFsKG4pICogKHggXiBuKSAqICgoMUwgLSB4KSBeIChkIC0gbikpCgl9",
  sl.annotateFunction(function (_d, _n, _x) {
    /* Statements */
    _x = _clip_3(_x, 0n, 1n);
    return _asterisk_2(
      _asterisk_2(_binomial_2(_d, _n), _circumflexAccent_2(_x, _n)),
      _circumflexAccent_2(_hyphenMinus_2(1n, _x), _hyphenMinus_2(_d, _n)),
    );
  }, ["d", "n", "x"]),
], [
  ["binaryExpansion"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbi5pbnRlZ2VyRGlnaXRzKDJMLCBrKQoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _integerDigits_3(_n, 2n, _k);
  }, ["n", "k"]),
], [
  ["binaryExpansion"],
  ["n"],
  "eyA6biB8CgkJbi5pbnRlZ2VyRGlnaXRzKDJMKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerDigits_2(_n, 2n);
  }, ["n"]),
], [
  ["binaryExponents"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCTFMLnRvRG8oc2VsZi5iaXRMZW5ndGgpIHsgOmluZGV4IHwKCQkJKHNlbGYuYml0QXQoaW5kZXgpID0gMUwpLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShpbmRleCAtIDFMKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      1n,
      _bitLength_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_bitAt_2(_self, _index), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _hyphenMinus_2(_index, 1n));
          }, []),
        );
      }, ["index"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["binaryRunLengthEncode"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAwTCkuaWYgewoJCQlzZWxmLmVycm9yKCdiaW5hcnlSdW5MZW5ndGhFbmNvZGU6IG5lZ2F0aXZlIGludGVnZXInKQoJCX0gewoJCQkoc2VsZiA9IDBMKS5pZiB7CgkJCQlbXQoJCQl9IHsKCQkJCXNlbGYuYmluYXJ5RXhwYW5zaW9uLnJ1bkxlbmd0aHMKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "binaryRunLengthEncode: negative integer");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_self, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return [];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _runLengths_1(_binaryExpansion_1(_self));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["bitIff"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJbGV0IGsgPSBwLmJpdExlbmd0aC5tYXgocS5iaXRMZW5ndGgpOwoJCVJhbmdlKGssIDFMLCAtMUwpLmNvbGxlY3QgeyA6aSB8CgkJCXAuYml0QXQoaSkgPSBxLmJpdEF0KGkpCgkJfS5ib29sZS5iaW5hcnlDb250cmFjdGlvbgoJfQ==",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    let _k = _max_2(_bitLength_1(_p), _bitLength_1(_q));
    return _binaryContraction_1(
      _boole_1(
        _collect_2(
          _Range_3(_k, 1n, -1n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _equalsSign_2(_bitAt_2(_p, _i), _bitAt_2(_q, _i));
          }, ["i"]),
        ),
      ),
    );
  }, ["p", "q"]),
], [
  ["bitImplies"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJbGV0IGsgPSBwLmJpdExlbmd0aC5tYXgocS5iaXRMZW5ndGgpOwoJCWxldCByID0gcC5iaXROb3Qoayk7CgkJci5iaXRPcihxKQoJfQ==",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    let _k = _max_2(_bitLength_1(_p), _bitLength_1(_q));
    let _r = _bitNot_2(_p, _k);
    return _bitOr_2(_r, _q);
  }, ["p", "q"]),
], [
  ["bitLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oLTFMLCAwTCkuaWYgewoJCQkwTAoJCX0gewoJCQlzZWxmLmlzUG9zaXRpdmUuaWYgewoJCQkJc2VsZi5pbnRlZ2VyTGVuZ3RoKDJMKQoJCQl9IHsKCQkJCXNlbGYuYml0Tm90LmludGVnZXJMZW5ndGgoMkwpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBetween_3(_self, -1n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isPositive_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _integerLength_2(_self, 2n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _integerLength_2(_bitNot_1(_self), 2n);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["bitNor"],
  ["a", "b", "k"],
  "eyA6YSA6YiA6ayB8CgkJYml0T3IoYSwgYikuYml0Tm90KGspCgl9",
  sl.annotateFunction(function (_a, _b, _k) {
    /* Statements */
    return _bitNot_2(_bitOr_2(_a, _b), _k);
  }, ["a", "b", "k"]),
], [
  ["bitNot"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJbGV0IGQgPSBzZWxmLmludGVnZXJEaWdpdHMoMkwsIGspOwoJCSgxTCAtIGQpLmZyb21EaWdpdHMoMkwpCgl9",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    let _d = _integerDigits_3(_self, 2n, _k);
    return _fromDigits_2(_hyphenMinus_2(1n, _d), 2n);
  }, ["self", "k"]),
], [
  ["bjorklundsAlgorithm"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJay5iam9ya2x1bmRzQWxnb3JpdGhtRG8obikgeyA6ZWFjaCB8IG5pbCB9Cgl9",
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _bjorklundsAlgorithmDo_3(
      _k,
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return null;
      }, ["each"]),
    );
  }, ["k", "n"]),
], [
  ["bjorklundsAlgorithmDo"],
  ["k", "n", "aFunction/1"],
  "eyA6ayA6biA6YUZ1bmN0aW9uLzEgfAoJCWxldCBzID0gMUwudG9Db2xsZWN0KG4pIHsgOmkgfAoJCQkoaSA8PSBrKS5pZiB7CgkJCQlbMUxdCgkJCX0gewoJCQkJWzBMXQoJCQl9CgkJfTsKCQlsZXQgZCA9IG4gLSBrOwoJCWxldCB6ID0gZDsKCQlhRnVuY3Rpb24ocyk7CgkJbiA6PSBrLm1heChkKTsKCQlrIDo9IGsubWluKGQpOwoJCXsKCQkJeiA+IDBMIHwgewoJCQkJayA+IDFMCgkJCX0KCQl9LndoaWxlVHJ1ZSB7CgkJCTFMLnRvRG8oaykgeyA6aSB8CgkJCQlzW2ldLmFkZEFsbCEoc1tzLnNpemUgLSBpICsgMUxdKQoJCQl9OwoJCQlzLnJlbW92ZUxhc3QhKGspOwoJCQlhRnVuY3Rpb24ocyk7CgkJCXogOj0geiAtIGs7CgkJCWQgOj0gbiAtIGs7CgkJCW4gOj0gay5tYXgoZCk7CgkJCWsgOj0gay5taW4oZCkKCQl9OwoJCXMuZmxhdHRlbgoJfQ==",
  sl.annotateFunction(function (_k, _n, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _k, _n, _aFunction_1",
    ); /* Statements */
    let _s = _toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_i, _k),
          sl.annotateFunction(function () {
            /* Statements */
            return [1n];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [0n];
          }, []),
        );
      }, ["i"]),
    );
    let _d = _hyphenMinus_2(_n, _k);
    let _z = _d;
    _aFunction_1(_s);
    _n = _max_2(_k, _d);
    _k = _min_2(_k, _d);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _greaterThanSign_2(_z, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_k, 1n);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _addAllInPlace_2(
              _at_2(_s, _i),
              _at_2(_s, _plusSign_2(_hyphenMinus_2(_size_1(_s), _i), 1n)),
            );
          }, ["i"]),
        );
        _removeLastInPlace_2(_s, _k);
        _aFunction_1(_s);
        _z = _hyphenMinus_2(_z, _k);
        _d = _hyphenMinus_2(_n, _k);
        _n = _max_2(_k, _d);
        return _k = _min_2(_k, _d);
      }, []),
    );
    return _flatten_1(_s);
  }, ["k", "n", "aFunction/1"]),
], [
  ["bjorklundsAlgorithmSequence"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJbGV0IGEgPSBbXTsKCQlrLmJqb3JrbHVuZHNBbGdvcml0aG1EbyhuKSB7IDplYWNoIHwKCQkJYS5hZGQhKGVhY2guZmxhdHRlbikKCQl9OwoJCWEKCX0=",
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    let _a = [];
    _bjorklundsAlgorithmDo_3(
      _k,
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_a, _flatten_1(_each));
      }, ["each"]),
    );
    return _a;
  }, ["k", "n"]),
], [
  ["boole"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQkwTAoJCX0gewoJCQlzZWxmLmlzT25lLmlmIHsKCQkJCTFMCgkJCX0gewoJCQkJc2VsZi5lcnJvcignYm9vbGUnKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOne_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "boole");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["byteHexString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0J5dGUuaWYgewoJCQlzZWxmCgkJCS5pbnRlZ2VyU3RyaW5nKDE2TCkKCQkJLnBhZExlZnQoWzJMXSwgJzAnKQoJCX0gewoJCQlzZWxmLmVycm9yKAoJCQkJJ0Zsb2F0Pj5ieXRlSGV4U3RyaW5nOiBub3QgYSBieXRlJwoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isByte_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _padLeft_3(_integerString_2(_self, 16n), [2n], "0");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Float>>byteHexString: not a byte");
      }, []),
    );
  }, ["self"]),
], [
  ["carryLessMultiplication"],
  ["m", "n", "b"],
  "eyA6bSA6biA6YiB8CgkJKGIgPSAyTCkuaWYgewoJCQlsZXQgcyA9IG0uemVybzsKCQkJewoJCQkJbiA+IDBMCgkJCX0ud2hpbGVUcnVlIHsKCQkJCSgxTCA9IChuICUgMkwpKS5pZlRydWUgewoJCQkJCXMgOj0gYml0WG9yKHMsIG0pCgkJCQl9OwoJCQkJbiA6PSBmbG9vcihuIC8gMkwpOwoJCQkJbSA6PSBtICogMkwKCQkJfTsKCQkJcwoJCX0gewoJCQliLmVycm9yKCdjYXJyeUxlc3NNdWx0aXBsaWNhdGlvbjogYiE9MicpCgkJfQoJfQ==",
  sl.annotateFunction(function (_m, _n, _b) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_b, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _s = _zero_1(_m);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_n, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _equalsSign_2(1n, _percentSign_2(_n, 2n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _s = _bitXor_2(_s, _m);
              }, []),
            );
            _n = _floor_1(_solidus_2(_n, 2n));
            return _m = _asterisk_2(_m, 2n);
          }, []),
        );
        return _s;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_b, "carryLessMultiplication: b!=2");
      }, []),
    );
  }, ["m", "n", "b"]),
], [
  ["carryLessMultiplication"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJY2FycnlMZXNzTXVsdGlwbGljYXRpb24obSwgbiwgMkwpCgl9",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _carryLessMultiplication_3(_m, _n, 2n);
  }, ["m", "n"]),
], [
  ["carryLessPower"],
  ["n", "m", "b"],
  "eyA6biA6bSA6YiB8CgkJeyA6eCB8CgkJCWNhcnJ5TGVzc011bHRpcGxpY2F0aW9uKHgsIG4sIGIpCgkJfS5pdGVyYXRlKG4ub25lLCBtKQoJfQ==",
  sl.annotateFunction(function (_n, _m, _b) {
    /* Statements */
    return _iterate_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _carryLessMultiplication_3(_x, _n, _b);
      }, ["x"]),
      _one_1(_n),
      _m,
    );
  }, ["n", "m", "b"]),
], [
  ["carryLessPower"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJY2FycnlMZXNzUG93ZXIobSwgbiwgMkwpCgl9",
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _carryLessPower_3(_m, _n, 2n);
  }, ["n", "m"]),
], [
  ["characterRange"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnRvQ29sbGVjdChhbkludGVnZXIsIGZyb21Db2RlUG9pbnQvMSkKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _toCollect_3(_self, _anInteger, _fromCodePoint_1);
  }, ["self", "anInteger"]),
], [
  ["combinations"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJMUwudG8obikuY29tYmluYXRpb25zKG0pCgl9",
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _combinations_2(_to_2(1n, _n), _m);
  }, ["n", "m"]),
], [
  ["commonResidue"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJc2VsZiAlIG1vZHVsdXMKCX0=",
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    return _percentSign_2(_self, _modulus);
  }, ["self", "modulus"]),
], [
  ["congruencePredicate"],
  ["c", "m"],
  "eyA6YyA6bSB8CgkJeyA6YiB8CgkJCWIgJSBtID0gYwoJCX0KCX0=",
  sl.annotateFunction(function (_c, _m) {
    /* Statements */
    return sl.annotateFunction(function (_b) {
      /* Statements */
      return _equalsSign_2(_percentSign_2(_b, _m), _c);
    }, ["b"]);
  }, ["c", "m"]),
], [
  ["decimalExpansion"],
  ["n"],
  "eyA6biB8CgkJbi5pbnRlZ2VyRGlnaXRzKDEwTCkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerDigits_2(_n, 10n);
  }, ["n"]),
], [
  ["dedekindPsi"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuLmRpdmlzb3JTdW0geyA6ZCB8CgkJCWQubW9lYml1c011IF4gMkwgLyBkCgkJfTsKCQkobiAqIG0pLnJvdW5kCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _divisorSum_2(
      _n,
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _solidus_2(_circumflexAccent_2(_moebiusMu_1(_d), 2n), _d);
      }, ["d"]),
    );
    return _round_1(_asterisk_2(_n, _m));
  }, ["n"]),
], [
  ["dedekindPsi"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKGsgKiAyTCkuam9yZGFuVG90aWVudChuKSAvIGsuam9yZGFuVG90aWVudChuKQoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _solidus_2(
      _jordanTotient_2(_asterisk_2(_k, 2n), _n),
      _jordanTotient_2(_k, _n),
    );
  }, ["n", "k"]),
], [
  ["digitCount"],
  ["n", "b", "d"],
  "eyA6biA6YiA6ZCB8CgkJbi5pbnRlZ2VyRGlnaXRzKGIpLmNvdW50IHsgOmVhY2ggfAoJCQllYWNoID0gZAoJCX0KCX0=",
  sl.annotateFunction(function (_n, _b, _d) {
    /* Statements */
    return _count_2(
      _integerDigits_2(_n, _b),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_each, _d);
      }, ["each"]),
    );
  }, ["n", "b", "d"]),
], [
  ["digitCount"],
  ["n", "b"],
  "eyA6biA6YiB8CgkJbGV0IGRpZ2l0cyA9IG4uaW50ZWdlckRpZ2l0cyhiKTsKCQkoYiAtIDFMKS50b0J5KDBMLCAtMUwpLmNvbGxlY3QgeyA6ZCB8CgkJCWRpZ2l0cy5jb3VudCB7IDplYWNoIHwKCQkJCWVhY2ggPSBkCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _digits = _integerDigits_2(_n, _b);
    return _collect_2(
      _toBy_3(_hyphenMinus_2(_b, 1n), 0n, -1n),
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _count_2(
          _digits,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _equalsSign_2(_each, _d);
          }, ["each"]),
        );
      }, ["d"]),
    );
  }, ["n", "b"]),
], [
  ["digitCount"],
  ["n"],
  "eyA6biB8CgkJbi5kaWdpdENvdW50KDEwTCkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _digitCount_2(_n, 10n);
  }, ["n"]),
], [
  ["digitProduct"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJc2VsZi5pbnRlZ2VyRGlnaXRzKGJhc2UpLnByb2R1Y3QKCX0=",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _product_1(_integerDigits_2(_self, _base));
  }, ["self", "base"]),
], [
  ["digitProduct"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaWdpdFByb2R1Y3QoMTBMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _digitProduct_2(_self, 10n);
  }, ["self"]),
], [
  ["digitSum"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJc2VsZi5pbnRlZ2VyRGlnaXRzKGJhc2UpLnN1bQoJfQ==",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _sum_1(_integerDigits_2(_self, _base));
  }, ["self", "base"]),
], [
  ["digitSum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaWdpdFN1bSgxMEwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _digitSum_2(_self, 10n);
  }, ["self"]),
], [
  ["digitalRoot"],
  ["x", "b"],
  "eyA6eCA6YiB8CgkJeC5kaWdpdGFsUm9vdFNldChiLCBzdW0vMSkuZmlyc3QKCX0=",
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _first_1(_digitalRootSet_3(_x, _b, _sum_1));
  }, ["x", "b"]),
], [
  ["digitalRootSet"],
  ["x", "b", "f/1"],
  "eyA6eCA6YiA6Zi8xIHwKCQlsZXQgc2VlbiA9IFNldChbXSwgPSk7CgkJewoJCQlzZWVuLmluY2x1ZGVzKHgpCgkJfS53aGlsZUZhbHNlIHsKCQkJc2Vlbi5hZGQhKHgpOwoJCQl4IDo9IHguaW50ZWdlckRpZ2l0cyhiKS5mCgkJfTsKCQlbeCwgc2Vlbl0KCX0=",
  sl.annotateFunction(function (_x, _b, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _x, _b, _f_1",
    ); /* Statements */
    let _seen = _Set_2([], _equalsSign_2);
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_seen, _x);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_seen, _x);
        return _x = _f_1(_integerDigits_2(_x, _b));
      }, []),
    );
    return [_x, _seen];
  }, ["x", "b", "f/1"]),
], [
  ["divideOutAll"],
  ["n", "d"],
  "eyA6biA6ZCB8CgkJbGV0IGEgPSBbbl07CgkJeyA6YnJlYWsvMCB8CgkJCWxldCBtID0gZC5kZXRlY3RJZk5vbmUgeyA6eCB8CgkJCQluLmRpdmlzaWJsZSh4KQoJCQl9IHsKCQkJCWJyZWFrKCkKCQkJfTsKCQkJbiA6PSBuIC8vIG07CgkJCWEuYWRkIShuKQoJCX0ucmVwZWF0Rm9yZXZlcldpdGhCcmVhazsKCQlhCgl9",
  sl.annotateFunction(function (_n, _d) {
    /* Statements */
    let _a = [_n];
    _repeatForeverWithBreak_1(sl.annotateFunction(function (_break_0) {
      sl.splArityCheck(
        _break_0,
        0,
        "Function definition: _break_0",
      ); /* Statements */
      let _m = _detectIfNone_3(
        _d,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _divisible_2(_n, _x);
        }, ["x"]),
        sl.annotateFunction(function () {
          /* Statements */
          return _break_0();
        }, []),
      );
      _n = _solidusSolidus_2(_n, _m);
      return _addInPlace_2(_a, _n);
    }, ["break/0"]));
    return _a;
  }, ["n", "d"]),
], [
  ["dividesImmediately"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYgLyBvcGVyYW5kKS5pc1ByaW1lCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isPrime_1(_solidus_2(_self, _operand));
  }, ["self", "operand"]),
], [
  ["divisorSum"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZGl2aXNvcnMuc3VtKGFGdW5jdGlvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _sum_2(_divisors_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["divisorSummatoryFunction"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHUgPSB4LmlzcXJ0OwoJCTJMICogMUwudG8odSkuc3VtIHsgOmsgfAoJCQkoeCAvIGspLmZsb29yCgkJfSAtIHUuc3F1YXJlCgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _u = _isqrt_1(_x);
    return _hyphenMinus_2(
      _asterisk_2(
        2n,
        _sum_2(
          _to_2(1n, _u),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _floor_1(_solidus_2(_x, _k));
          }, ["k"]),
        ),
      ),
      _square_1(_u),
    );
  }, ["x"]),
], [
  ["divisors"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBJbnRlZ2VyKHNlbGYpOwoJCTFMLnRvKG4pLnNlbGVjdCB7IDplYWNoIHwKCQkJbiBcXCBlYWNoID0gMEwKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _Integer_1(_self);
    return _select_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_reverseSolidusReverseSolidus_2(_n, _each), 0n);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["elementaryCellularAutomaton"],
  ["ruleNumber", "initialState", "stepLimit"],
  "eyA6cnVsZU51bWJlciA6aW5pdGlhbFN0YXRlIDpzdGVwTGltaXQgfAoJCWxldCBzdGF0ZVNpemUgPSBpbml0aWFsU3RhdGUuc2l6ZTsKCQlsZXQgcnVsZVRhYmxlID0gcnVsZU51bWJlci5pbnRlZ2VyRGlnaXRzKDJMLCA4TCk7CgkJbGV0IHN0ZXBDb3VudCA9IDBMOwoJCWxldCBhbnN3ZXIgPSBbaW5pdGlhbFN0YXRlXTsKCQlsZXQgcHJldmlvdXNTdGF0ZSA9IGluaXRpYWxTdGF0ZTsKCQl7CgkJCXN0ZXBDb3VudCA8IHN0ZXBMaW1pdAoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IG5leHRTdGF0ZSA9IDFMLnRvQ29sbGVjdChzdGF0ZVNpemUpIHsgOmkgfAoJCQkJbGV0IGogPSBbaSAtIDFMLCBpLCBpICsgMUxdOwoJCQkJbGV0IGsgPSBwcmV2aW91c1N0YXRlLmF0QWxsV3JhcChqKS5mcm9tRGlnaXRzKDJMKTsKCQkJCXJ1bGVUYWJsZVs4TCAtIGtdCgkJCX07CgkJCWFuc3dlci5hZGQhKG5leHRTdGF0ZSk7CgkJCXByZXZpb3VzU3RhdGUgOj0gbmV4dFN0YXRlOwoJCQlzdGVwQ291bnQgOj0gc3RlcENvdW50ICsgMUwKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_ruleNumber, _initialState, _stepLimit) {
    /* Statements */
    let _stateSize = _size_1(_initialState);
    let _ruleTable = _integerDigits_3(_ruleNumber, 2n, 8n);
    let _stepCount = 0n;
    let _answer = [_initialState];
    let _previousState = _initialState;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_stepCount, _stepLimit);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _nextState = _toCollect_3(
          1n,
          _stateSize,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _j = [_hyphenMinus_2(_i, 1n), _i, _plusSign_2(_i, 1n)];
            let _k = _fromDigits_2(_atAllWrap_2(_previousState, _j), 2n);
            return _at_2(_ruleTable, _hyphenMinus_2(8n, _k));
          }, ["i"]),
        );
        _addInPlace_2(_answer, _nextState);
        _previousState = _nextState;
        return _stepCount = _plusSign_2(_stepCount, 1n);
      }, []),
    );
    return _answer;
  }, ["ruleNumber", "initialState", "stepLimit"]),
], [
  ["euclideanAlgorithm"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJewoJCQliICE9IDBMCgkJfS53aGlsZVRydWUgewoJCQlsZXQgdCA9IGI7CgkJCWIgOj0gYSAlIGI7CgkJCWEgOj0gdAoJCX07CgkJYQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_b, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _t = _b;
        _b = _percentSign_2(_a, _b);
        return _a = _t;
      }, []),
    );
    return _a;
  }, ["a", "b"]),
], [
  ["euclidsFormula"],
  ["m", "n", "k"],
  "eyA6bSA6biA6ayB8CgkJbGV0IGEgPSBrICogKG0uc3F1YXJlIC0gbi5zcXVhcmUpOwoJCWxldCBiID0gayAqIDJMICogbSAqIG47CgkJbGV0IGMgPSBrICogKG0uc3F1YXJlICsgbi5zcXVhcmUpOwoJCVthLCBiLCBjXQoJfQ==",
  sl.annotateFunction(function (_m, _n, _k) {
    /* Statements */
    let _a = _asterisk_2(_k, _hyphenMinus_2(_square_1(_m), _square_1(_n)));
    let _b = _asterisk_2(_asterisk_2(_asterisk_2(_k, 2n), _m), _n);
    let _c = _asterisk_2(_k, _plusSign_2(_square_1(_m), _square_1(_n)));
    return [_a, _b, _c];
  }, ["m", "n", "k"]),
], [
  ["euclidsFormula"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJZXVjbGlkc0Zvcm11bGEobSwgbiwgMUwpCgl9",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _euclidsFormula_3(_m, _n, 1n);
  }, ["m", "n"]),
], [
  ["eulerPhi"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQkwTAoJCX0gewoJCQlsZXQgbCA9IHNlbGYuaXNOZWdhdGl2ZS5pZiB7CgkJCQktMUwudG9CeShzZWxmLCAtMUwpCgkJCX0gewoJCQkJMUwudG8oc2VsZikKCQkJfTsKCQkJbC5zZWxlY3QgeyA6ZWFjaCB8CgkJCQlzZWxmLmdjZChlYWNoKSA9IDFMCgkJCX0uc2l6ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _l = _if_3(
          _isNegative_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _toBy_3(-1n, _self, -1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _to_2(1n, _self);
          }, []),
        );
        return _size_1(_select_2(
          _l,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _equalsSign_2(_gcd_2(_self, _each), 1n);
          }, ["each"]),
        ));
      }, []),
    );
  }, ["self"]),
], [
  ["eulerPhiInverse"],
  ["m"],
  "eyA6bSB8CgkJKG0gPSAxTCkuaWYgewoJCQlbMUwsIDJMXQoJCX0gewoJCQltLmlzT2RkLmlmIHsKCQkJCVtdCgkJCX0gewoJCQkJbGV0IHAgPSBzZWxlY3QoZGl2aXNvcnMobSkgKyAxTCwgaXNQcmltZS8xKTsKCQkJCWxldCBubWF4ID0gbSAqIChwIC8gKHAgLSAxTCkpLnByb2R1Y3Q7CgkJCQlsZXQgbiA9IG07CgkJCQlsZXQgbm4gPSBbXTsKCQkJCXsgbiA8PSBubWF4IH0ud2hpbGVUcnVlIHsKCQkJCQkobi5ldWxlclBoaSA9IG0pLmlmVHJ1ZSB7CgkJCQkJCW5uLmFkZCEobikKCQkJCQl9OwoJCQkJCW4gOj0gbiArIDFMCgkJCQl9OwoJCQkJbm4KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_m, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [1n, 2n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOdd_1(_m),
          sl.annotateFunction(function () {
            /* Statements */
            return [];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _p = _select_2(_plusSign_2(_divisors_1(_m), 1n), _isPrime_1);
            let _nmax = _asterisk_2(
              _m,
              _product_1(_solidus_2(_p, _hyphenMinus_2(_p, 1n))),
            );
            let _n = _m;
            let _nn = [];
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_n, _nmax);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _ifTrue_2(
                  _equalsSign_2(_eulerPhi_1(_n), _m),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addInPlace_2(_nn, _n);
                  }, []),
                );
                return _n = _plusSign_2(_n, 1n);
              }, []),
            );
            return _nn;
          }, []),
        );
      }, []),
    );
  }, ["m"]),
], [
  ["evenPart"],
  ["n"],
  "eyA6biB8CgkJKG4gPSAwTCkuaWYgewoJCQkxTAoJCX0gewoJCQkyTCBeIG4uaW50ZWdlckV4cG9uZW50KDJMKQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _circumflexAccent_2(2n, _integerExponent_2(_n, 2n));
      }, []),
    );
  }, ["n"]),
], [
  ["extendedEuclideanAlgorithm"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IFtyMCwgcl0gPSBbYSwgYl07CgkJbGV0IFtzMCwgc10gPSBbMUwsIDBMXTsKCQlsZXQgW3QwLCB0XSA9IFswTCwgMUxdOwoJCXsKCQkJciAhPSAwTAoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IHF1b3RpZW50ID0gcjAgLy8gcjsKCQkJW3IwLCByXSA6PSBbciwgcjAgLSAocXVvdGllbnQgKiByKV07CgkJCVtzMCwgc10gOj0gW3MsIHMwIC0gKHF1b3RpZW50ICogcyldOwoJCQlbdDAsIHRdIDo9IFt0LCB0MCAtIChxdW90aWVudCAqIHQpXQoJCX07CgkJKHIwIDwgMCkuaWYgewoJCQlbcjAuLSwgW3MwLCB0MF0uLV0KCQl9IHsKCQkJW3IwLCBbczAsIHQwXV0KCQl9Cgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2([_a, _b], 2n);
    let _r0 = _at_2(__SplVar1, 1n);
    let _r = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2([1n, 0n], 2n);
    let _s0 = _at_2(__SplVar2, 1n);
    let _s = _at_2(__SplVar2, 2n);
    let __SplVar3 = _assertIsOfSize_2([0n, 1n], 2n);
    let _t0 = _at_2(__SplVar3, 1n);
    let _t = _at_2(__SplVar3, 2n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_r, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _quotient = _solidusSolidus_2(_r0, _r);
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar4 = [_r, _hyphenMinus_2(_r0, _asterisk_2(_quotient, _r))];
          _r0 = _at_2(__SplVar4, 1n);
          return _r = _at_2(__SplVar4, 2n);
        }, []));
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar5 = [_s, _hyphenMinus_2(_s0, _asterisk_2(_quotient, _s))];
          _s0 = _at_2(__SplVar5, 1n);
          return _s = _at_2(__SplVar5, 2n);
        }, []));
        return _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar6 = [_t, _hyphenMinus_2(_t0, _asterisk_2(_quotient, _t))];
          _t0 = _at_2(__SplVar6, 1n);
          return _t = _at_2(__SplVar6, 2n);
        }, []));
      }, []),
    );
    return _if_3(
      _lessThanSign_2(_r0, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [_hyphenMinus_1(_r0), _hyphenMinus_1([_s0, _t0])];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [_r0, [_s0, _t0]];
      }, []),
    );
  }, ["a", "b"]),
], [
  ["extendedGcd"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmV4dGVuZGVkRXVjbGlkZWFuQWxnb3JpdGhtKGFuSW50ZWdlcikKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _extendedEuclideanAlgorithm_2(_self, _anInteger);
  }, ["self", "anInteger"]),
], [
  ["foldIndex"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJc2VsZi5mb2xkKDFMLCBzaXplKQoJfQ==",
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _fold_3(_self, 1n, _size);
  }, ["self", "size"]),
], [
  ["gcd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQlsZXQgYSA9IHNlbGYuYWJzOwoJCQlsZXQgYiA9IG9wZXJhbmQuYWJzOwoJCQl7CgkJCQliID0gMEwKCQkJfS53aGlsZUZhbHNlIHsKCQkJCWxldCByID0gYSAlIGI7CgkJCQlhIDo9IGI7CgkJCQliIDo9IHIKCQkJfTsKCQkJYQoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkoc2VsZiwgZ2NkLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _abs_1(_self);
        let _b = _abs_1(_operand);
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_b, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _r = _percentSign_2(_a, _b);
            _a = _b;
            return _b = _r;
          }, []),
        );
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_operand, _self, _gcd_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["gcdSum"],
  ["n"],
  "eyA6biB8CgkJMUwudG8obikuc3VtIHsgOmsgfAoJCQlnY2QobiwgaykKCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _gcd_2(_n, _k);
      }, ["k"]),
    );
  }, ["n"]),
], [
  ["hammingNumbers"],
  ["end", "start"],
  "eyA6ZW5kIDpzdGFydCB8CgkJbGV0IGFuc3dlciA9IElkZW50aXR5U2V0KCk7CgkJbGV0IHN0ZXAgPSB7IDpuIHwKCQkJKG4gPD0gZW5kKS5pZlRydWUgewoJCQkJYW5zd2VyLmluY2x1ZGVzKG4pLmlmRmFsc2UgewoJCQkJCWFuc3dlci51bmNoZWNrZWRJbmNsdWRlIShuKTsKCQkJCQlzdGVwKG4gKiAyTCk7CgkJCQkJc3RlcChuICogM0wpOwoJCQkJCXN0ZXAobiAqIDVMKQoJCQkJfQoJCQl9CgkJfTsKCQlzdGVwKHN0YXJ0KTsKCQlTb3J0ZWRMaXN0KGFuc3dlcikuY29sbGVjdGlvbgoJfQ==",
  sl.annotateFunction(function (_end, _start) {
    /* Statements */
    let _answer = _IdentitySet_0();
    let _step_1 = sl.annotateFunction(function (_n) {
      /* Statements */
      return _ifTrue_2(
        _lessThanSignEqualsSign_2(_n, _end),
        sl.annotateFunction(function () {
          /* Statements */
          return _ifFalse_2(
            _includes_2(_answer, _n),
            sl.annotateFunction(function () {
              /* Statements */
              _uncheckedIncludeInPlace_2(_answer, _n);
              _step_1(_asterisk_2(_n, 2n));
              _step_1(_asterisk_2(_n, 3n));
              return _step_1(_asterisk_2(_n, 5n));
            }, []),
          );
        }, []),
      );
    }, ["n"]);
    sl.splArityCheck(_step_1, 1, "Initializer: _step_1");
    _step_1(_start);
    return _collection_1(_SortedList_1(_answer));
  }, ["end", "start"]),
], [
  ["hammingNumbers"],
  ["end"],
  "eyA6ZW5kIHwKCQloYW1taW5nTnVtYmVycyhlbmQsIDFMKQoJfQ==",
  sl.annotateFunction(function (_end) {
    /* Statements */
    return _hammingNumbers_2(_end, 1n);
  }, ["end"]),
], [
  ["hammingWeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaWdpdENvdW50KDJMLCAxTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _digitCount_3(_self, 2n, 1n);
  }, ["self"]),
], [
  ["hexDigitCharacter"],
  ["self"],
  "eyA6c2VsZiB8CgkJJzAxMjM0NTY3ODlBQkNERUYnLmF0KHNlbGYgKyAxTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2("0123456789ABCDEF", _plusSign_2(_self, 1n));
  }, ["self"]),
], [
  ["inEnglishWords"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1pbHMgPSBbCgkJCScnLAoJCQknIHRob3VzYW5kJywKCQkJJyBtaWxsaW9uJywgJyBiaWxsaW9uJywKCQkJJyB0cmlsbGlvbicsICcgcXVhZHJpbGxpb24nLAoJCQknIHF1aW50aWxsaW9uJywgJyBzZXh0aWxsaW9uJywKCQkJJyBzZXB0aWxsaW9uJywgJyBvY3RpbGxpb24nLAoJCQknIG5vbmlsbGlvbicsICcgZGVjaWxsaW9uJywKCQkJJyB1bmRlY2lsbGlvbicsICcgZHVvZGVjaWxsaW9uJywKCQkJJyB0cmVkZWNpbGxpb24nLCAnIHF1YXR0dW9yZGVjaWxsaW9uJywKCQkJJyBxdWluZGVjaWxsaW9uJywgJyBzZXhkZWNpbGxpb24nLAoJCQknIHNlcHRlbmRlY2lsbGlvbicsICcgb2N0b2RlY2lsbGlvbicsCgkJCScgbm92ZW1kZWNpbGxpb24nLCAnIHZpZ2ludGlsbGlvbicKCQldOwoJCShzZWxmID0gMEwpLmlmIHsKCQkJJ3plcm8nCgkJfSB7CgkJCWxldCBtaW51cyA9ICcnOwoJCQlsZXQgbnVtID0gc2VsZjsKCQkJbGV0IGFuc3dlciA9ICcnOwoJCQlsZXQgbWlsQ291bnQgPSAxTDsKCQkJKHNlbGYgPCAwTCkuaWZUcnVlIHsKCQkJCW1pbnVzIDo9ICduZWdhdGl2ZSAnOwoJCQkJbnVtIDo9IHNlbGYubmVnYXRlCgkJCX07CgkJCXsKCQkJCW51bSA+IDBMCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWxldCB0aHJlZSA9IChudW0gJSAxMDAwTCkudGhyZWVEaWdpdE5hbWU7CgkJCQludW0gOj0gbnVtIC8vIDEwMDBMOwoJCQkJdGhyZWUuaXNFbXB0eS5pZkZhbHNlIHsKCQkJCQlhbnN3ZXIuaXNFbXB0eS5pZkZhbHNlIHsKCQkJCQkJYW5zd2VyIDo9ICcsICcgKysgYW5zd2VyCgkJCQkJfTsKCQkJCQlhbnN3ZXIgOj0gdGhyZWUgKysgbWlsc1ttaWxDb3VudF0gKysgYW5zd2VyCgkJCQl9OwoJCQkJbWlsQ291bnQgOj0gbWlsQ291bnQgKyAxTAoJCQl9OwoJCQltaW51cyArKyBhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mils = [
      "",
      " thousand",
      " million",
      " billion",
      " trillion",
      " quadrillion",
      " quintillion",
      " sextillion",
      " septillion",
      " octillion",
      " nonillion",
      " decillion",
      " undecillion",
      " duodecillion",
      " tredecillion",
      " quattuordecillion",
      " quindecillion",
      " sexdecillion",
      " septendecillion",
      " octodecillion",
      " novemdecillion",
      " vigintillion",
    ];
    return _if_3(
      _equalsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return "zero";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _minus = "";
        let _num = _self;
        let _answer = "";
        let _milCount = 1n;
        _ifTrue_2(
          _lessThanSign_2(_self, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _minus = "negative ";
            return _num = _negate_1(_self);
          }, []),
        );
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_num, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _three = _threeDigitName_1(_percentSign_2(_num, 1000n));
            _num = _solidusSolidus_2(_num, 1000n);
            _ifFalse_2(
              _isEmpty_1(_three),
              sl.annotateFunction(function () {
                /* Statements */
                _ifFalse_2(
                  _isEmpty_1(_answer),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _answer = _plusSignPlusSign_2(", ", _answer);
                  }, []),
                );
                return _answer = _plusSignPlusSign_2(
                  _plusSignPlusSign_2(_three, _at_2(_mils, _milCount)),
                  _answer,
                );
              }, []),
            );
            return _milCount = _plusSign_2(_milCount, 1n);
          }, []),
        );
        return _plusSignPlusSign_2(_minus, _answer);
      }, []),
    );
  }, ["self"]),
], [
  ["integerCompositions"],
  ["n"],
  "eyA6biB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCW4uaW50ZWdlckNvbXBvc2l0aW9uc0RvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoLmNvcHkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _integerCompositionsDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
], [
  ["integerCompositions"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCW4uaW50ZWdlckNvbXBvc2l0aW9uc0RvKGspIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoLmNvcHkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _integerCompositionsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
], [
  ["integerCompositionsDo"],
  ["n", "kList", "aFunction/1"],
  "eyA6biA6a0xpc3QgOmFGdW5jdGlvbi8xIHwKCQlrTGlzdC5kbyB7IDprIHwKCQkJbi5pbnRlZ2VyQ29tcG9zaXRpb25zRXhhY3RseURvKGssIGFGdW5jdGlvbi8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_n, _kList, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _n, _kList, _aFunction_1",
    ); /* Statements */
    return _do_2(
      _kList,
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _integerCompositionsExactlyDo_3(_n, _k, _aFunction_1);
      }, ["k"]),
    );
  }, ["n", "kList", "aFunction/1"]),
], [
  ["integerCompositionsDo"],
  ["n", "aFunction/1"],
  "eyA6biA6YUZ1bmN0aW9uLzEgfAoJCWludGVnZXJDb21wb3NpdGlvbnNEbyhuLCAxTC50byhuKSwgYUZ1bmN0aW9uLzEpCgl9",
  sl.annotateFunction(function (_n, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _n, _aFunction_1",
    ); /* Statements */
    return _integerCompositionsDo_3(_n, _to_2(1n, _n), _aFunction_1);
  }, ["n", "aFunction/1"]),
], [
  ["integerCompositionsExactly"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCW4uaW50ZWdlckNvbXBvc2l0aW9uc0V4YWN0bHlEbyhrKSB7IDplYWNoIHwKCQkJYW5zd2VyLmFkZCEoZWFjaC5jb3B5KQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _integerCompositionsExactlyDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
], [
  ["integerCompositionsExactlyDo"],
  ["n", "k", "aFunction/1"],
  "eyA6biA6ayA6YUZ1bmN0aW9uLzEgfAoJCShuIDwgaykuaWZGYWxzZSB7CgkJCWxldCBhID0gTGlzdChrLCAxTCk7CgkJCWFba10gOj0gbiAtIGsgKyAxTDsKCQkJYUZ1bmN0aW9uKGEpOwoJCQl7CgkJCQlhWzFMXSA9IChuIC0gayArIDFMKQoJCQl9LndoaWxlRmFsc2UgewoJCQkJbGV0IGxhc3QgPSBrOwoJCQkJewoJCQkJCWFbbGFzdF0gPSAxTAoJCQkJfS53aGlsZVRydWUgewoJCQkJCWxhc3QgOj0gbGFzdCAtIDFMCgkJCQl9OwoJCQkJbGV0IHogPSBhW2xhc3RdOwoJCQkJYVtsYXN0IC0gMUxdIDo9IGFbbGFzdCAtIDFMXSArIDFMOwoJCQkJYVtsYXN0XSA6PSAxTDsKCQkJCWFba10gOj0geiAtIDFMOwoJCQkJYUZ1bmN0aW9uKGEpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_n, _k, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _n, _k, _aFunction_1",
    ); /* Statements */
    return _ifFalse_2(
      _lessThanSign_2(_n, _k),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _List_2(_k, 1n);
        _putInPlace_3(_a, _k, _plusSign_2(_hyphenMinus_2(_n, _k), 1n));
        _aFunction_1(_a);
        return _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(
              _at_2(_a, 1n),
              _plusSign_2(_hyphenMinus_2(_n, _k), 1n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _last = _k;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_at_2(_a, _last), 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _last = _hyphenMinus_2(_last, 1n);
              }, []),
            );
            let _z = _at_2(_a, _last);
            _putInPlace_3(
              _a,
              _hyphenMinus_2(_last, 1n),
              _plusSign_2(_at_2(_a, _hyphenMinus_2(_last, 1n)), 1n),
            );
            _putInPlace_3(_a, _last, 1n);
            _putInPlace_3(_a, _k, _hyphenMinus_2(_z, 1n));
            return _aFunction_1(_a);
          }, []),
        );
      }, []),
    );
  }, ["n", "k", "aFunction/1"]),
], [
  ["integerCompositionsWeak"],
  ["n"],
  "eyA6biB8CgkJaW50ZWdlckNvbXBvc2l0aW9uc1dlYWsobiwgMUwudG8obikpCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerCompositionsWeak_2(_n, _to_2(1n, _n));
  }, ["n"]),
], [
  ["integerCompositionsWeak"],
  ["n", "kList"],
  "eyA6biA6a0xpc3QgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlrTGlzdC5kbyB7IDprIHwKCQkJbi5pbnRlZ2VyQ29tcG9zaXRpb25zV2Vha0V4YWN0bHlEbyhrKSB7IDplYWNoIHwKCQkJCWFuc3dlci5hZGQhKGVhY2guY29weSkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_n, _kList) {
    /* Statements */
    let _answer = [];
    _do_2(
      _kList,
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _integerCompositionsWeakExactlyDo_3(
          _n,
          _k,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _addInPlace_2(_answer, _copy_1(_each));
          }, ["each"]),
        );
      }, ["k"]),
    );
    return _answer;
  }, ["n", "kList"]),
], [
  ["integerCompositionsWeakExactly"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCW4uaW50ZWdlckNvbXBvc2l0aW9uc1dlYWtFeGFjdGx5RG8oaykgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2guY29weSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _integerCompositionsWeakExactlyDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
], [
  ["integerCompositionsWeakExactlyDo"],
  ["n", "k", "aFunction/1"],
  "eyA6biA6ayA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhID0gTGlzdChrLCAwTCk7CgkJYVtrXSA6PSBuOwoJCWFGdW5jdGlvbihhKTsKCQl7CgkJCWFbMUxdID0gbgoJCX0ud2hpbGVGYWxzZSB7CgkJCWxldCBsYXN0ID0gazsKCQkJewoJCQkJYVtsYXN0XSA9IDBMCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWxhc3QgOj0gbGFzdCAtIDFMCgkJCX07CgkJCWxldCB6ID0gYVtsYXN0XTsKCQkJYVtsYXN0IC0gMUxdIDo9IGFbbGFzdCAtIDFMXSArIDFMOwoJCQlhW2xhc3RdIDo9IDBMOwoJCQlhW2tdIDo9IHogLSAxTDsKCQkJYUZ1bmN0aW9uKGEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_n, _k, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _n, _k, _aFunction_1",
    ); /* Statements */
    let _a = _List_2(_k, 0n);
    _putInPlace_3(_a, _k, _n);
    _aFunction_1(_a);
    return _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_at_2(_a, 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _last = _k;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_at_2(_a, _last), 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _last = _hyphenMinus_2(_last, 1n);
          }, []),
        );
        let _z = _at_2(_a, _last);
        _putInPlace_3(
          _a,
          _hyphenMinus_2(_last, 1n),
          _plusSign_2(_at_2(_a, _hyphenMinus_2(_last, 1n)), 1n),
        );
        _putInPlace_3(_a, _last, 0n);
        _putInPlace_3(_a, _k, _hyphenMinus_2(_z, 1n));
        return _aFunction_1(_a);
      }, []),
    );
  }, ["n", "k", "aFunction/1"]),
], [
  ["integerConcatenation"],
  ["m", "n", "b"],
  "eyA6bSA6biA6YiB8CgkJKG0gKiAoYiBeIG4uaW50ZWdlckxlbmd0aChiKSkpICsgbgoJfQ==",
  sl.annotateFunction(function (_m, _n, _b) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(_m, _circumflexAccent_2(_b, _integerLength_2(_n, _b))),
      _n,
    );
  }, ["m", "n", "b"]),
], [
  ["integerConcatenation"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJaW50ZWdlckNvbmNhdGVuYXRpb24obSwgbiwgMTBMKQoJfQ==",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _integerConcatenation_3(_m, _n, 10n);
  }, ["m", "n"]),
], [
  ["integerExponent"],
  ["n", "b"],
  "eyA6biA6YiB8CgkJbGV0IGFuc3dlciA9IDBMOwoJCXsKCQkJbi5kaXZpc2libGUoYiBeIChhbnN3ZXIgKyAxTCkpCgkJfS53aGlsZVRydWUgewoJCQlhbnN3ZXIgOj0gYW5zd2VyICsgMUwKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _answer = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(
          _n,
          _circumflexAccent_2(_b, _plusSign_2(_answer, 1n)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer = _plusSign_2(_answer, 1n);
      }, []),
    );
    return _answer;
  }, ["n", "b"]),
], [
  ["integerReverse"],
  ["self", "base", "length"],
  "eyA6c2VsZiA6YmFzZSA6bGVuZ3RoIHwKCQlzZWxmLmludGVnZXJEaWdpdHMoYmFzZSwgbGVuZ3RoKS5yZXZlcnNlLmZyb21EaWdpdHMoYmFzZSkKCX0=",
  sl.annotateFunction(function (_self, _base, _length) {
    /* Statements */
    return _fromDigits_2(
      _reverse_1(_integerDigits_3(_self, _base, _length)),
      _base,
    );
  }, ["self", "base", "length"]),
], [
  ["integerReverse"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJc2VsZi5pbnRlZ2VyRGlnaXRzKGJhc2UpLnJldmVyc2UuZnJvbURpZ2l0cyhiYXNlKQoJfQ==",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _fromDigits_2(_reverse_1(_integerDigits_2(_self, _base)), _base);
  }, ["self", "base"]),
], [
  ["integerReverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyUmV2ZXJzZSgxMEwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerReverse_2(_self, 10n);
  }, ["self"]),
], [
  ["isAbundantNumber"],
  ["n"],
  "eyA6biB8CgkJbi5kaXZpc29ycy5zdW0gPiAoMkwgKiBuKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _greaterThanSign_2(_sum_1(_divisors_1(_n)), _asterisk_2(2n, _n));
  }, ["n"]),
], [
  ["isAmicablePair"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbS5kaXZpc29ycy5hbGxCdXRMYXN0LnN1bSA9IG4gJiB7CgkJCW4uZGl2aXNvcnMuYWxsQnV0TGFzdC5zdW0gPSBtCgkJfQoJfQ==",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_sum_1(_allButLast_1(_divisors_1(_m))), _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_sum_1(_allButLast_1(_divisors_1(_n))), _m);
      }, []),
    );
  }, ["m", "n"]),
], [
  ["isColossallyAbundantNumber"],
  ["n"],
  "eyA6biB8CgkJKG4gPiAyMjQ0MDMxMjExOTY2NTQ0MDBMKS5pZiB7CgkJCW4uZXJyb3IoJ2lzQ29sb3NzYWxseUFidW5kYW50TnVtYmVyOiBkb21haW4gZXJyb3InKQoJCX0gewoJCQlbCgkJCQkyTCwgNkwsIDEyTCwgNjBMLCAxMjBMLAoJCQkJMzYwTCwgMjUyMEwsIDUwNDBMLCA1NTQ0MEwsIDcyMDcyMEwsCgkJCQkxNDQxNDQwTCwgNDMyNDMyMEwsIDIxNjIxNjAwTCwgMzY3NTY3MjAwTCwgNjk4Mzc3NjgwMEwsCgkJCQkxNjA2MjY4NjY0MDBMLCAzMjEyNTM3MzI4MDBMLCA5MzE2MzU4MjUxMjAwTCwgMjg4ODA3MTA1Nzg3MjAwTCwgMjAyMTY0OTc0MDUxMDQwMEwsCgkJCQk2MDY0OTQ5MjIxNTMxMjAwTCwgMjI0NDAzMTIxMTk2NjU0NDAwTAoJCQldLmluY2x1ZGVzKG4pCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_n, 224403121196654400n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "isColossallyAbundantNumber: domain error");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2([
          2n,
          6n,
          12n,
          60n,
          120n,
          360n,
          2520n,
          5040n,
          55440n,
          720720n,
          1441440n,
          4324320n,
          21621600n,
          367567200n,
          6983776800n,
          160626866400n,
          321253732800n,
          9316358251200n,
          288807105787200n,
          2021649740510400n,
          6064949221531200n,
          224403121196654400n,
        ], _n);
      }, []),
    );
  }, ["n"]),
], [
  ["isCongruence"],
  ["b", "x", "m"],
  "eyA6YiA6eCA6bSB8CgkJbGV0IGMgPSB4ICUgbTsKCQkoYiAlIG0pID0gYwoJfQ==",
  sl.annotateFunction(function (_b, _x, _m) {
    /* Statements */
    let _c = _percentSign_2(_x, _m);
    return _equalsSign_2(_percentSign_2(_b, _m), _c);
  }, ["b", "x", "m"]),
], [
  ["isCubeFree"],
  ["n"],
  "eyA6biB8CgkJbGV0IFtfLCBkXSA9IG4uZmFjdG9ySW50ZWdlci50cmFuc3Bvc2U7CgkJZC5tYXggPCAzTAoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_transpose_1(_factorInteger_1(_n)), 2n);
    let __SplUnused13 = _at_2(__SplVar7, 1n);
    let _d = _at_2(__SplVar7, 2n);
    return _lessThanSign_2(_max_1(_d), 3n);
  }, ["n"]),
], [
  ["isCubicResidue"],
  ["q", "p"],
  "eyA6cSA6cCB8CgkJbGV0IHIgPSBxLm1vZChwKTsKCQkwTC50byhwIC0gMUwpLmFueVNhdGlzZnkgeyA6eCB8CgkJCXguY3ViZS5tb2QocCkgPSByCgkJfQoJfQ==",
  sl.annotateFunction(function (_q, _p) {
    /* Statements */
    let _r = _mod_2(_q, _p);
    return _anySatisfy_2(
      _to_2(0n, _hyphenMinus_2(_p, 1n)),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _equalsSign_2(_mod_2(_cube_1(_x), _p), _r);
      }, ["x"]),
    );
  }, ["q", "p"]),
], [
  ["isDeficientNumber"],
  ["n"],
  "eyA6biB8CgkJbi5kaXZpc29ycy5zdW0gPCAoMkwgKiBuKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _lessThanSign_2(_sum_1(_divisors_1(_n)), _asterisk_2(2n, _n));
  }, ["n"]),
], [
  ["isFundamentalDiscriminant"],
  ["n"],
  "eyA6biB8CgkJbiAhPSAxTCAmIHsKCQkJbiAlIDRMID0gMUwgfCB7CgkJCQlsZXQgbSA9IG4gJSAxNkw7CgkJCQltID0gOEwgfCB7CgkJCQkJbSA9IDEyTAoJCQkJfQoJCQl9CgkJfSAmIHsKCQkJKG4gLy8gKDJMIF4gbi5pbnRlZ2VyRXhwb25lbnQoMkwpKSkuaXNTcXVhcmVGcmVlCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _ampersand_2(
        _exclamationMarkEqualsSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _verticalLine_2(
            _equalsSign_2(_percentSign_2(_n, 4n), 1n),
            sl.annotateFunction(function () {
              /* Statements */
              let _m = _percentSign_2(_n, 16n);
              return _verticalLine_2(
                _equalsSign_2(_m, 8n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_m, 12n);
                }, []),
              );
            }, []),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _isSquareFree_1(
          _solidusSolidus_2(
            _n,
            _circumflexAccent_2(2n, _integerExponent_2(_n, 2n)),
          ),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["isHappyNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wZXJmZWN0RGlnaXRhbEludmFyaWFudFNlcXVlbmNlKDEwTCwgMkwpLmxhc3QgPSAxTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(
      _last_1(_perfectDigitalInvariantSequence_3(_self, 10n, 2n)),
      1n,
    );
  }, ["self"]),
], [
  ["isHarmonicDivisorNumber"],
  ["n"],
  "eyA6biB8CgkJKAoJCQluICogZGl2aXNvclNpZ21hKDBMLCBuKQoJCQkvCgkJCWRpdmlzb3JTaWdtYSgxTCwgbikKCQkpLmlzSW50ZWdlclZhbHVlZE51bWJlcgoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isIntegerValuedNumber_1(
      _solidus_2(
        _asterisk_2(_n, _divisorSigma_2(0n, _n)),
        _divisorSigma_2(1n, _n),
      ),
    );
  }, ["n"]),
], [
  ["isHighlyAbundantNumber"],
  ["n"],
  "eyA6biB8CgkJbGV0IGsgPSBuLmRpdmlzb3JzLnN1bTsKCQkxTC50byhuIC0gMUwpLmFsbFNhdGlzZnkgeyA6aSB8CgkJCWsgPiBpLmRpdmlzb3JzLnN1bQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = _sum_1(_divisors_1(_n));
    return _allSatisfy_2(
      _to_2(1n, _hyphenMinus_2(_n, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _greaterThanSign_2(_k, _sum_1(_divisors_1(_i)));
      }, ["i"]),
    );
  }, ["n"]),
], [
  ["isHighlyCompositeNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSAwTC5kaXZpc29yU2lnbWEoc2VsZik7CgkJMUwudG8oc2VsZiAtIDFMKS5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQluID4gMEwuZGl2aXNvclNpZ21hKGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _divisorSigma_2(0n, _self);
    return _allSatisfy_2(
      _to_2(1n, _hyphenMinus_2(_self, 1n)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _greaterThanSign_2(_n, _divisorSigma_2(0n, _each));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["isKaprekarNumber"],
  ["self", "base", "power"],
  "eyA6c2VsZiA6YmFzZSA6cG93ZXIgfAoJCWxldCBuID0gc2VsZi5pbnRlZ2VyTGVuZ3RoKGJhc2UpOwoJCWxldCBkID0gKHNlbGYgXiBwb3dlcikuaW50ZWdlckRpZ2l0cyhiYXNlKTsKCQlsZXQgcCA9IGQubGFzdChuKS5mcm9tRGlnaXRzKGJhc2UpOwoJCWxldCBxID0gZC5kcm9wTGFzdChuKS5mcm9tRGlnaXRzKGJhc2UpOwoJCShwICsgcSkgPSBzZWxmCgl9",
  sl.annotateFunction(function (_self, _base, _power) {
    /* Statements */
    let _n = _integerLength_2(_self, _base);
    let _d = _integerDigits_2(_circumflexAccent_2(_self, _power), _base);
    let _p = _fromDigits_2(_last_2(_d, _n), _base);
    let _q = _fromDigits_2(_dropLast_2(_d, _n), _base);
    return _equalsSign_2(_plusSign_2(_p, _q), _self);
  }, ["self", "base", "power"]),
], [
  ["isKaprekarNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0thcHJla2FyTnVtYmVyKDEwTCwgMkwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isKaprekarNumber_3(_self, 10n, 2n);
  }, ["self"]),
], [
  ["isKeithNumber"],
  ["n", "b"],
  "eyA6biA6YiB8CgkJbGV0IGQgPSBuLmludGVnZXJEaWdpdHMoYik7CgkJbGV0IHQgPSBkLnNpemU7CgkJbGV0IHggPSBkLmxhc3Q7CgkJewoJCQl4IDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJeCA6PSBkLmxhc3QodCkuc3VtOwoJCQlkLmFkZCEoeCkKCQl9OwoJCSh4ID0gbikKCX0=",
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _d = _integerDigits_2(_n, _b);
    let _t = _size_1(_d);
    let _x = _last_1(_d);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_x, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _sum_1(_last_2(_d, _t));
        return _addInPlace_2(_d, _x);
      }, []),
    );
    return (_equalsSign_2(_x, _n));
  }, ["n", "b"]),
], [
  ["isKeithNumber"],
  ["n"],
  "eyA6biB8CgkJbi5pc0tlaXRoTnVtYmVyKDEwTCkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isKeithNumber_2(_n, 10n);
  }, ["n"]),
], [
  ["isNarcissisticNumber"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJbGV0IHBvd2VyID0gc2VsZi5pbnRlZ2VyTGVuZ3RoKGJhc2UpOwoJCShzZWxmLmludGVnZXJEaWdpdHMoYmFzZSkgXiBwb3dlcikuc3VtID0gc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let _power = _integerLength_2(_self, _base);
    return _equalsSign_2(
      _sum_1(_circumflexAccent_2(_integerDigits_2(_self, _base), _power)),
      _self,
    );
  }, ["self", "base"]),
], [
  ["isNarcissisticNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05hcmNpc3Npc3RpY051bWJlcigxMEwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNarcissisticNumber_2(_self, 10n);
  }, ["self"]),
], [
  ["isPalindrome"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJc2VsZi5pbnRlZ2VyRGlnaXRzKGJhc2UpLmlzUGFsaW5kcm9tZQoJfQ==",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _isPalindrome_1(_integerDigits_2(_self, _base));
  }, ["self", "base"]),
], [
  ["isPalindrome"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1BhbGluZHJvbWUoMTBMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isPalindrome_2(_self, 10n);
  }, ["self"]),
], [
  ["isPerfectCube"],
  ["n"],
  "eyA6biB8CgkJbi5jdWJlUm9vdC5pc05lYXJJbnRlZ2VyKDEuMEUtMTQpCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isNearInteger_2(
      _cubeRoot_1(_n),
      _times_2(1.0, _power_2(10.0, -14.0)),
    );
  }, ["n"]),
], [
  ["isPerfectDigitalInvariant"],
  ["self", "base", "power"],
  "eyA6c2VsZiA6YmFzZSA6cG93ZXIgfAoJCXNlbGYucGVyZmVjdERpZ2l0YWxJbnZhcmlhbnRGdW5jdGlvbihiYXNlLCBwb3dlcikgPSBzZWxmCgl9",
  sl.annotateFunction(function (_self, _base, _power) {
    /* Statements */
    return _equalsSign_2(
      _perfectDigitalInvariantFunction_3(_self, _base, _power),
      _self,
    );
  }, ["self", "base", "power"]),
], [
  ["isPerfectNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaXZpc29ycy5hbGxCdXRMYXN0LnN1bSA9IHNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_sum_1(_allButLast_1(_divisors_1(_self))), _self);
  }, ["self"]),
], [
  ["isPerfectPower"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPj0gNEwpICYgewoJCQlsZXQgYWxwaGEgPSBzZWxmLmZhY3RvckludGVnZXIuY29sdW1uKDJMKTsKCQkJYWxwaGEuZ2NkID4gMUwKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_self, 4n),
      sl.annotateFunction(function () {
        /* Statements */
        let _alpha = _column_2(_factorInteger_1(_self), 2n);
        return _greaterThanSign_2(_gcd_1(_alpha), 1n);
      }, []),
    );
  }, ["self"]),
], [
  ["isPerfectSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLmludGVnZXJTcXVhcmVSb290OwoJCXNlbGYgPSAobiAqIG4pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _integerSquareRoot_1(_self);
    return _equalsSign_2(_self, _asterisk_2(_n, _n));
  }, ["self"]),
], [
  ["isPositiveOddInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Bvc2l0aXZlSW50ZWdlciAmIHsKCQkJc2VsZiAlIDJMID0gMUwKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPositiveInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_percentSign_2(_self, 2n), 1n);
      }, []),
    );
  }, ["self"]),
], [
  ["isPrimitiveAbundantNumber"],
  ["n"],
  "eyA6biB8CgkJbi5pc0FidW5kYW50TnVtYmVyICYgewoJCQluLmRpdmlzb3JzLmFsbEJ1dExhc3QuYWxsU2F0aXNmeShpc0RlZmljaWVudE51bWJlci8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _isAbundantNumber_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _allSatisfy_2(
          _allButLast_1(_divisors_1(_n)),
          _isDeficientNumber_1,
        );
      }, []),
    );
  }, ["n"]),
], [
  ["isPrimitivePythagoreanTriple"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJW2EsIGIsIGNdLmFsbFNhdGlzZnkoaXNJbnRlZ2VyVmFsdWVkTnVtYmVyLzEpICYgewoJCQlhLmlzQ29wcmltZShiKSAmIHsKCQkJCVthLCBiXS5jb2xsZWN0KGlzT2RkLzEpLmJvb2xlLnN1bSA9IDFMICYgewoJCQkJCShhLnNxdWFyZSArIGIuc3F1YXJlKSA9IGMuc3F1YXJlCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _ampersand_2(
      _allSatisfy_2([_a, _b, _c], _isIntegerValuedNumber_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isCoprime_2(_a, _b),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _equalsSign_2(
                _sum_1(_boole_1(_collect_2([_a, _b], _isOdd_1))),
                1n,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(
                  _plusSign_2(_square_1(_a), _square_1(_b)),
                  _square_1(_c),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["a", "b", "c"]),
], [
  ["isPrimitivePythagoreanTriple"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJaXNQcmltaXRpdmVQeXRoYWdvcmVhblRyaXBsZShhLCBiLCAoYS5zcXVhcmUgKyBiLnNxdWFyZSkuc3FydCkKCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _isPrimitivePythagoreanTriple_3(
      _a,
      _b,
      _sqrt_1(_plusSign_2(_square_1(_a), _square_1(_b))),
    );
  }, ["a", "b"]),
], [
  ["isPronicNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSBzZWxmLmlzcXJ0OwoJCXNlbGYgPSAoeCAqICh4ICsgMUwpKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _isqrt_1(_self);
    return _equalsSign_2(_self, _asterisk_2(_x, _plusSign_2(_x, 1n)));
  }, ["self"]),
], [
  ["isPseudoperfectNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5kaXZpc29ycwoJCS5hbGxCdXRMYXN0CgkJLnBvd2VyU2V0CgkJLmFueVNhdGlzZnkgeyA6ZWFjaCB8CgkJCWVhY2guc3VtID0gc2VsZgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _anySatisfy_2(
      _powerSet_1(_allButLast_1(_divisors_1(_self))),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_sum_1(_each), _self);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["isPythagoreanTriple"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJKGEuc3F1YXJlICsgYi5zcXVhcmUpID0gYy5zcXVhcmUKCX0=",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _equalsSign_2(
      _plusSign_2(_square_1(_a), _square_1(_b)),
      _square_1(_c),
    );
  }, ["a", "b", "c"]),
], [
  ["isPythagoreanTriple"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJaXNQeXRoYWdvcmVhblRyaXBsZShhLCBiLCAoYS5zcXVhcmUgKyBiLnNxdWFyZSkuaXNxcnQpCgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _isPythagoreanTriple_3(
      _a,
      _b,
      _isqrt_1(_plusSign_2(_square_1(_a), _square_1(_b))),
    );
  }, ["a", "b"]),
], [
  ["isQuadraticResidue"],
  ["q", "p"],
  "eyA6cSA6cCB8CgkJbGV0IHIgPSBxLm1vZChwKTsKCQkxTC50bygocCAvIDJMKS5mbG9vcikuYW55U2F0aXNmeSB7IDp4IHwKCQkJeC5zcXVhcmUubW9kKHApID0gcgoJCX0KCX0=",
  sl.annotateFunction(function (_q, _p) {
    /* Statements */
    let _r = _mod_2(_q, _p);
    return _anySatisfy_2(
      _to_2(1n, _floor_1(_solidus_2(_p, 2n))),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _equalsSign_2(_mod_2(_square_1(_x), _p), _r);
      }, ["x"]),
    );
  }, ["q", "p"]),
], [
  ["isRefactorableNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaXZpc2libGUoCgkJCXNlbGYuZGl2aXNvcnMuc2l6ZQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _divisible_2(_self, _size_1(_divisors_1(_self)));
  }, ["self"]),
], [
  ["isRegularNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZUxpbWl0IDw9IDVMCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSignEqualsSign_2(_primeLimit_1(_self), 5n);
  }, ["self"]),
], [
  ["isRepeatingDecimal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsUGVyaW9kID4gMEwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _greaterThanSign_2(_decimalPeriod_1(_self), 0n);
  }, ["self"]),
], [
  ["isRoughNumber"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJc2VsZi5wcmltZUZhY3RvcnMuYWxsU2F0aXNmeSB7IDplYWNoIHwKCQkJZWFjaCA+PSBrCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _allSatisfy_2(
      _primeFactors_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _greaterThanSignEqualsSign_2(_each, _k);
      }, ["each"]),
    );
  }, ["self", "k"]),
], [
  ["isSinglyEven"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0V2ZW4gJiB7CgkJCXNlbGYuZGl2aXNpYmxlKDRMKS5ub3QKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isEven_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_divisible_2(_self, 4n));
      }, []),
    );
  }, ["self"]),
], [
  ["isSmoothNumber"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJc2VsZi5wcmltZUxpbWl0IDw9IGsKCX0=",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _lessThanSignEqualsSign_2(_primeLimit_1(_self), _k);
  }, ["self", "k"]),
], [
  ["isSphenicNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZUZyZWUgJiB7CgkJCXNlbGYuaXNBbG1vc3RQcmltZSgzTCkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isSquareFree_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isAlmostPrime_2(_self, 3n);
      }, []),
    );
  }, ["self"]),
], [
  ["isSquareFree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlmYWxzZQoJCX0gewoJCQlzZWxmLmFicy5kaXZpc29ycy5hbGxCdXRGaXJzdC5ub25lU2F0aXNmeShpc1BlcmZlY3RTcXVhcmUvMSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _noneSatisfy_2(
          _allButFirst_1(_divisors_1(_abs_1(_self))),
          _isPerfectSquare_1,
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isSumOfTwoSquares"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mYWN0b3JJbnRlZ2VyLnNlbGVjdCB7IDplYWNoIHwKCQkJKGVhY2hbMUxdICUgNEwpID0gM0wKCQl9LmFsbFNhdGlzZnkgeyA6ZWFjaCB8CgkJCWVhY2hbMkxdLmlzRXZlbgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(
      _select_2(
        _factorInteger_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _equalsSign_2(_percentSign_2(_at_2(_each, 1n), 4n), 3n);
        }, ["each"]),
      ),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _isEven_1(_at_2(_each, 2n));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["isSumProductNumber"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJbGV0IGQgPSBzZWxmLmludGVnZXJEaWdpdHMoYmFzZSk7CgkJKGQuc3VtICogZC5wcm9kdWN0KSA9IHNlbGYKCX0=",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let _d = _integerDigits_2(_self, _base);
    return _equalsSign_2(_asterisk_2(_sum_1(_d), _product_1(_d)), _self);
  }, ["self", "base"]),
], [
  ["isSumProductNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1N1bVByb2R1Y3ROdW1iZXIoMTBMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isSumProductNumber_2(_self, 10n);
  }, ["self"]),
], [
  ["isSuperabundantNumber"],
  ["n"],
  "eyA6biB8CgkJbGV0IHggPSBuLmRpdmlzb3JzLnN1bSAvIG47CgkJMUwudG8obiAtIDFMKS5hbGxTYXRpc2Z5IHsgOmsgfAoJCQlsZXQgeSA9IGsuZGl2aXNvcnMuc3VtIC8gazsKCQkJeCA+IHkKCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _x = _solidus_2(_sum_1(_divisors_1(_n)), _n);
    return _allSatisfy_2(
      _to_2(1n, _hyphenMinus_2(_n, 1n)),
      sl.annotateFunction(function (_k) {
        /* Statements */
        let _y = _solidus_2(_sum_1(_divisors_1(_k)), _k);
        return _greaterThanSign_2(_x, _y);
      }, ["k"]),
    );
  }, ["n"]),
], [
  ["isSuperiorHighlyCompositeNumber"],
  ["n"],
  "eyA6biB8CgkJKG4gPiA2MDY0OTQ5MjIxNTMxMjAwTCkuaWYgewoJCQluLmVycm9yKCdpc1N1cGVyaW9ySGlnaGx5Q29tcG9zaXRlTnVtYmVyOiBkb21haW4gZXJyb3InKQoJCX0gewoJCQlbCgkJCQkyTCwgNkwsIDEyTCwgNjBMLCAxMjBMLAoJCQkJMzYwTCwgMjUyMEwsIDUwNDBMLCA1NTQ0MEwsIDcyMDcyMEwsCgkJCQkxNDQxNDQwTCwgNDMyNDMyMEwsIDIxNjIxNjAwTCwgMzY3NTY3MjAwTCwgNjk4Mzc3NjgwMEwsCgkJCQkxMzk2NzU1MzYwMEwsIDMyMTI1MzczMjgwMEwsIDIyNDg3NzYxMjk2MDBMLCA2NTIxNDUwNzc1ODQwMEwsIDE5NTY0MzUyMzI3NTIwMEwsCgkJCQk2MDY0OTQ5MjIxNTMxMjAwTAoJCQldLmluY2x1ZGVzKG4pCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_n, 6064949221531200n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "isSuperiorHighlyCompositeNumber: domain error");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2([
          2n,
          6n,
          12n,
          60n,
          120n,
          360n,
          2520n,
          5040n,
          55440n,
          720720n,
          1441440n,
          4324320n,
          21621600n,
          367567200n,
          6983776800n,
          13967553600n,
          321253732800n,
          2248776129600n,
          65214507758400n,
          195643523275200n,
          6064949221531200n,
        ], _n);
      }, []),
    );
  }, ["n"]),
], [
  ["isSuperparticular"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA9IDJMCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_self, 2n);
  }, ["self"]),
], [
  ["isTerminatingDecimal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsUGVyaW9kID0gMEwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_decimalPeriod_1(_self), 0n);
  }, ["self"]),
], [
  ["isTriangularNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiA4TCArIDFMKS5pc1BlcmZlY3RTcXVhcmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isPerfectSquare_1(_plusSign_2(_asterisk_2(_self, 8n), 1n));
  }, ["self"]),
], [
  ["isUnhappyNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0hhcHB5TnVtYmVyLm5vdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _not_1(_isHappyNumber_1(_self));
  }, ["self"]),
], [
  ["isWeirdNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0FidW5kYW50TnVtYmVyICYgewoJCQlzZWxmLmlzUHNldWRvcGVyZmVjdE51bWJlci5ub3QKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isAbundantNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isPseudoperfectNumber_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["jacobiSymbol"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJbS5pc09kZC5pZiB7CgkJCW0uaXNPbmUuaWYgewoJCQkJMUwKCQkJfSB7CgkJCQltLmZhY3RvckludGVnZXIuY29sbGVjdCB7IDplYWNoIHwKCQkJCQluLmxlZ2VuZHJlU3ltYm9sKGVhY2hbMUxdKSBeIGVhY2hbMkxdCgkJCQl9LnByb2R1Y3QKCQkJfQoJCX0gewoJCQlbbiwgbV0uZXJyb3IoJ2phY29iaVN5bWJvbDogZXZlbiBtPycpCgkJfQoJfQ==",
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _if_3(
      _isOdd_1(_m),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOne_1(_m),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _product_1(
              _collect_2(
                _factorInteger_1(_m),
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _circumflexAccent_2(
                    _legendreSymbol_2(_n, _at_2(_each, 1n)),
                    _at_2(_each, 2n),
                  );
                }, ["each"]),
              ),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_n, _m], "jacobiSymbol: even m?");
      }, []),
    );
  }, ["n", "m"]),
], [
  ["jordanTotient"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJbi5pc0NvbGxlY3Rpb24uaWYgewoJCQluLmNvbGxlY3QgeyA6aSB8CgkJCQlqb3JkYW5Ub3RpZW50KGssIGkpCgkJCX0KCQl9IHsKCQkJbi5kaXZpc29yU3VtIHsgOmQgfAoJCQkJKGQgXiBrKSAqIChuIC8vIGQpLm1vZWJpdXNNdQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _if_3(
      _isCollection_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _jordanTotient_2(_k, _i);
          }, ["i"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _divisorSum_2(
          _n,
          sl.annotateFunction(function (_d) {
            /* Statements */
            return _asterisk_2(
              _circumflexAccent_2(_d, _k),
              _moebiusMu_1(_solidusSolidus_2(_n, _d)),
            );
          }, ["d"]),
        );
      }, []),
    );
  }, ["k", "n"]),
], [
  ["kroneckerSymbol"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJYi5pc1Bvc2l0aXZlLmlmIHsKCQkJYi5pc09kZC5pZiB7CgkJCQlhLmphY29iaVN5bWJvbChiKQoJCQl9IHsKCQkJCWEuaXNFdmVuLmlmIHsKCQkJCQkwTAoJCQkJfSB7CgkJCQkJbGV0IHIgPSBhICUgOEw7CgkJCQkJKAoJCQkJCQlyID0gMUwgfCB7CgkJCQkJCQlyID0gN0wKCQkJCQkJfQoJCQkJCSkuaWYgewoJCQkJCQlhLmtyb25lY2tlclN5bWJvbChiIC8vIDJMKQoJCQkJCX0gewoJCQkJCQkwTCAtIGEua3JvbmVja2VyU3ltYm9sKGIgLy8gMkwpCgkJCQkJfQoJCQkJfQoJCQl9CgkJfSB7CgkJCWIuaXNOZWdhdGl2ZS5pZiB7CgkJCQlhLmlzTmVnYXRpdmUuaWYgewoJCQkJCTBMIC0gYS5rcm9uZWNrZXJTeW1ib2woMEwgLSBiKQoJCQkJfSB7CgkJCQkJYS5rcm9uZWNrZXJTeW1ib2woMEwgLSBiKQoJCQkJfQoJCQl9IHsKCQkJCShhLmFicyA9IDFMKS5ib29sZQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _if_3(
      _isPositive_1(_b),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOdd_1(_b),
          sl.annotateFunction(function () {
            /* Statements */
            return _jacobiSymbol_2(_a, _b);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isEven_1(_a),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _r = _percentSign_2(_a, 8n);
                return _if_3(
                  _verticalLine_2(
                    _equalsSign_2(_r, 1n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_r, 7n);
                    }, []),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _kroneckerSymbol_2(_a, _solidusSolidus_2(_b, 2n));
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(
                      0n,
                      _kroneckerSymbol_2(_a, _solidusSolidus_2(_b, 2n)),
                    );
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNegative_1(_b),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isNegative_1(_a),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(
                  0n,
                  _kroneckerSymbol_2(_a, _hyphenMinus_2(0n, _b)),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _kroneckerSymbol_2(_a, _hyphenMinus_2(0n, _b));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _boole_1(_equalsSign_2(_abs_1(_a), 1n));
          }, []),
        );
      }, []),
    );
  }, ["a", "b"]),
], [
  ["lcm"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQlzZWxmLnVuY2hlY2tlZExjbShvcGVyYW5kKQoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkoc2VsZiwgbGNtLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedLcm_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_operand, _self, _lcm_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["leadingDigit"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJc2VsZi5pbnRlZ2VyRGlnaXRzKGJhc2UpLmZpcnN0Cgl9",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _first_1(_integerDigits_2(_self, _base));
  }, ["self", "base"]),
], [
  ["legendreSymbol"],
  ["a", "p"],
  "eyA6YSA6cCB8CgkJbGV0IGUgPSAocCAtIDFMKSAvLyAyTDsKCQlsZXQgciA9IHBvd2VyTW9kKGEsIGUsIHApOwoJCShyID4gMUwpLmlmIHsgciAtIHAgfSB7IHIgfQoJfQ==",
  sl.annotateFunction(function (_a, _p) {
    /* Statements */
    let _e = _solidusSolidus_2(_hyphenMinus_2(_p, 1n), 2n);
    let _r = _powerMod_3(_a, _e, _p);
    return _if_3(
      _greaterThanSign_2(_r, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_r, _p);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
    );
  }, ["a", "p"]),
], [
  ["minimalResidue"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJbGV0IHAgPSBzZWxmICUgbW9kdWx1czsKCQlsZXQgcSA9IHAgLSBtb2R1bHVzOwoJCShwIDwgcS5hYnMpLmlmIHsKCQkJcAoJCX0gewoJCQlxCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    let _p = _percentSign_2(_self, _modulus);
    let _q = _hyphenMinus_2(_p, _modulus);
    return _if_3(
      _lessThanSign_2(_p, _abs_1(_q)),
      sl.annotateFunction(function () {
        /* Statements */
        return _p;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _q;
      }, []),
    );
  }, ["self", "modulus"]),
], [
  ["modularInverse"],
  ["a", "n"],
  "eyA6YSA6biB8CgkJbGV0IHQgPSAwTDsKCQlsZXQgdDEgPSAxTDsKCQlsZXQgciA9IChuIDwgMEwpLmlmIHsgbi5uZWdhdGUgfSB7IG4gfTsKCQlsZXQgcjEgPSAoYSA8IDBMKS5pZiB7IChuIC0gKGEubmVnYXRlICUgbikpICUgbiB9IHsgYSAlIG4gfTsKCQl7CgkJCXIxICE9IDBMCgkJfS53aGlsZVRydWUgewoJCQlsZXQgcXVvdGllbnQgPSByIC8vIHIxOwoJCQlbdCwgdDFdIDo9IFt0MSwgdCAtIChxdW90aWVudCAqIHQxKV07CgkJCVtyLCByMV0gOj0gW3IxLCByIC0gKHF1b3RpZW50ICogcjEpXQoJCX07CgkJKHIgPiAxTCkuaWYgewoJCQknbW9kdWxhckludmVyc2U6IG5vdCBpbnZlcnRpYmxlJy5lcnJvcgoJCX0gewoJCQkodCA8IDBMKS5pZlRydWUgewoJCQkJdCA6PSB0ICsgbgoJCQl9OwoJCQkobiA8IDBMKS5pZlRydWUgewoJCQkJdCA6PSB0ICsgbgoJCQl9OwoJCQl0CgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _n) {
    /* Statements */
    let _t = 0n;
    let _t1 = 1n;
    let _r = _if_3(
      _lessThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _n;
      }, []),
    );
    let _r1 = _if_3(
      _lessThanSign_2(_a, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _percentSign_2(
          _hyphenMinus_2(_n, _percentSign_2(_negate_1(_a), _n)),
          _n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _percentSign_2(_a, _n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_r1, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _quotient = _solidusSolidus_2(_r, _r1);
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar8 = [
            _t1,
            _hyphenMinus_2(_t, _asterisk_2(_quotient, _t1)),
          ];
          _t = _at_2(__SplVar8, 1n);
          return _t1 = _at_2(__SplVar8, 2n);
        }, []));
        return _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar9 = [
            _r1,
            _hyphenMinus_2(_r, _asterisk_2(_quotient, _r1)),
          ];
          _r = _at_2(__SplVar9, 1n);
          return _r1 = _at_2(__SplVar9, 2n);
        }, []));
      }, []),
    );
    return _if_3(
      _greaterThanSign_2(_r, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("modularInverse: not invertible");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _lessThanSign_2(_t, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _t = _plusSign_2(_t, _n);
          }, []),
        );
        _ifTrue_2(
          _lessThanSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _t = _plusSign_2(_t, _n);
          }, []),
        );
        return _t;
      }, []),
    );
  }, ["a", "n"]),
], [
  ["multiplicativeDigitalRoot"],
  ["x", "b"],
  "eyA6eCA6YiB8CgkJeC5kaWdpdGFsUm9vdFNldChiLCBwcm9kdWN0LzEpLmZpcnN0Cgl9",
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _first_1(_digitalRootSet_3(_x, _b, _product_1));
  }, ["x", "b"]),
], [
  ["multiplicativeDigitalRoot"],
  ["x"],
  "eyA6eCB8CgkJeC5tdWx0aXBsaWNhdGl2ZURpZ2l0YWxSb290KDEwTCkKCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _multiplicativeDigitalRoot_2(_x, 10n);
  }, ["x"]),
], [
  ["multiplicativeOrder"],
  ["k", "n", "r"],
  "eyA6ayBJbnRlZ2VyIDpuIDpyIHwKCQlyIDo9IHIgJSBuOwoJCShuID0gMUwpLmlmIHsKCQkJMUwKCQl9IHsKCQkJay5pc0NvcHJpbWUobikuaWYgewoJCQkJbGV0IG0gPSAxTDsKCQkJCXsKCQkJCQlyLmluY2x1ZGVzKGsgXiBtICUgbikKCQkJCX0ud2hpbGVGYWxzZSB7CgkJCQkJbSA6PSBtICsgMUwKCQkJCX07CgkJCQltCgkJCX0gewoJCQkJbmlsCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_k, _n, _r) {
    /* Statements */
    _k = _Integer_1(_k);
    _r = _percentSign_2(_r, _n);
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isCoprime_2(_k, _n),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = 1n;
            _whileFalse_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _includes_2(
                  _r,
                  _percentSign_2(_circumflexAccent_2(_k, _m), _n),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _m = _plusSign_2(_m, 1n);
              }, []),
            );
            return _m;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
        );
      }, []),
    );
  }, ["k", "n", "r"]),
], [
  ["multiplicativeOrder"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJay5tdWx0aXBsaWNhdGl2ZU9yZGVyKG4sIFsxTF0pCgl9",
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _multiplicativeOrder_3(_k, _n, [1n]);
  }, ["k", "n"]),
], [
  ["multiplicativePersistence"],
  ["x", "b"],
  "eyA6eCA6YiB8CgkJeC5kaWdpdGFsUm9vdFNldChiLCBwcm9kdWN0LzEpLnNlY29uZC5zaXplIC0gMUwKCX0=",
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _hyphenMinus_2(
      _size_1(_second_1(_digitalRootSet_3(_x, _b, _product_1))),
      1n,
    );
  }, ["x", "b"]),
], [
  ["multiplicativeSuborder"],
  ["a", "n"],
  "eyA6YSA6biB8CgkJKAoJCQluID4gMUwgJiB7CgkJCQlhLmdjZChuKSA9IDFMCgkJCX0KCQkpLmlmIHsKCQkJbGV0IG0gPSBuIC0gMUw7CgkJCTFMLnRvKEluZmluaXR5KS5kZXRlY3QgeyA6ZSB8CgkJCQlsZXQgciA9IChhIF4gZSkgJSBuOwoJCQkJciA9IDFMIHwgeyByID0gbSB9CgkJCX0KCQl9IHsKCQkJMEwKCQl9Cgl9",
  sl.annotateFunction(function (_a, _n) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _greaterThanSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_gcd_2(_a, _n), 1n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _hyphenMinus_2(_n, 1n);
        return _detect_2(
          _to_2(1n, Infinity),
          sl.annotateFunction(function (_e) {
            /* Statements */
            let _r = _percentSign_2(_circumflexAccent_2(_a, _e), _n);
            return _verticalLine_2(
              _equalsSign_2(_r, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_r, _m);
              }, []),
            );
          }, ["e"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["a", "n"]),
], [
  ["negabinaryExpansion"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSBuLmFicyArIDEuMDsKCQlsZXQgYiA9IGEubG9nKDQuMCkgKyAyLjA7CgkJbGV0IGMgPSAoNC4wIF4gYi5mbG9vckZsb2F0KSAtIDEuMDsKCQlsZXQgZCA9IGMgLyAzLjAgKiAyLjA7CgkJKG4gKyBkKS5iaXRYb3IoZCkuTC5pbnRlZ2VyRGlnaXRzKDJMKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _plusSign_2(_abs_1(_n), 1.0);
    let _b = _plusSign_2(_log_2(_a, 4.0), 2.0);
    let _c = _hyphenMinus_2(_circumflexAccent_2(4.0, _floorFloat_1(_b)), 1.0);
    let _d = _asterisk_2(_solidus_2(_c, 3.0), 2.0);
    return _integerDigits_2(_L_1(_bitXor_2(_plusSign_2(_n, _d), _d)), 2n);
  }, ["n"]),
], [
  ["numberDigit"],
  ["x", "n", "b"],
  "eyA6eCA6biA6YiB8CgkJeCA6PSB4LmFiczsKCQluLmlzQ29sbGVjdGlvbi5pZiB7CgkJCW4uY29sbGVjdCB7IDptIHwKCQkJCXgubnVtYmVyRGlnaXQobSwgYikKCQkJfQoJCX0gewoJCQluLnRpbWVzUmVwZWF0IHsKCQkJCXggOj0geCAvLyBiCgkJCX07CgkJCXggJSBiCgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _n, _b) {
    /* Statements */
    _x = _abs_1(_x);
    return _if_3(
      _isCollection_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _n,
          sl.annotateFunction(function (_m) {
            /* Statements */
            return _numberDigit_3(_x, _m, _b);
          }, ["m"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _timesRepeat_2(
          _n,
          sl.annotateFunction(function () {
            /* Statements */
            return _x = _solidusSolidus_2(_x, _b);
          }, []),
        );
        return _percentSign_2(_x, _b);
      }, []),
    );
  }, ["x", "n", "b"]),
], [
  ["numberOfCompositions"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJLyogKG4gLSAxKS5mYWN0b3JpYWwgLyAoKGsgLSAxKS5mYWN0b3JpYWwgKiAobiAtIGspLmZhY3RvcmlhbCkgKi8KCQliaW5vbWlhbChuIC0gMUwsIGsgLSAxTCkKCX0=",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _binomial_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_k, 1n));
  }, ["n", "k"]),
], [
  ["numberOfCompositionsWeak"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJLyogKG4gKyBrIC0gMSkuZmFjdG9yaWFsIC8gKG4uZmFjdG9yaWFsICogKGsgLSAxKS5mYWN0b3JpYWwpICovCgkJYmlub21pYWwobiArIGsgLSAxTCwgbikKCX0=",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _binomial_2(_hyphenMinus_2(_plusSign_2(_n, _k), 1n), _n);
  }, ["n", "k"]),
], [
  ["numberOfDigitsInBase"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYuaXNOZWdhdGl2ZS5pZiB7CgkJCXNlbGYubmVnYXRlLm51bWJlck9mRGlnaXRzSW5CYXNlKHJhZGl4KQoJCX0gewoJCQkoc2VsZiA8IHJhZGl4KS5pZiB7CgkJCQkxTAoJCQl9IHsKCQkJCXJhZGl4LmlzUG93ZXJPZlR3by5pZiB7CgkJCQkJKHNlbGYuaGlnaEJpdCArIHJhZGl4LmhpZ2hCaXQgLSAyTCkucXVvdGllbnQoCgkJCQkJCXJhZGl4LmhpZ2hCaXQgLSAxTAoJCQkJCSkKCQkJCX0gewoJCQkJCWxldCBxID0gc2VsZjsKCQkJCQlsZXQgdG90YWwgPSAwTDsKCQkJCQl7CgkJCQkJCWxldCBuRGlnaXRzID0gKHJhZGl4ID0gMTBMKS5pZiB7CgkJCQkJCQkoKHEuaGlnaEJpdCAtIDFMKSAqIDEyMzNMID4+IDEyTCkgKyAxTAoJCQkJCQl9IHsKCQkJCQkJCXEuaGlnaEJpdC5xdW90aWVudChyYWRpeC5oaWdoQml0KQoJCQkJCQl9OwoJCQkJCQl0b3RhbCA6PSB0b3RhbCArIG5EaWdpdHM7CgkJCQkJCXEgOj0gcS5xdW90aWVudChyYWRpeC5yYWlzZWRUb0ludGVnZXIobkRpZ2l0cykpOwoJCQkJCQkocSA8IHJhZGl4KQoJCQkJCX0ud2hpbGVGYWxzZTsKCQkJCQkocSA9IDBMKS5pZiB7CgkJCQkJCXRvdGFsCgkJCQkJfSB7CgkJCQkJCXRvdGFsICsgMUwKCQkJCQl9CgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _numberOfDigitsInBase_2(_negate_1(_self), _radix);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_self, _radix),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isPowerOfTwo_1(_radix),
              sl.annotateFunction(function () {
                /* Statements */
                return _quotient_2(
                  _hyphenMinus_2(
                    _plusSign_2(_highBit_1(_self), _highBit_1(_radix)),
                    2n,
                  ),
                  _hyphenMinus_2(_highBit_1(_radix), 1n),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _q = _self;
                let _total = 0n;
                _whileFalse_1(sl.annotateFunction(function () {
                  /* Statements */
                  let _nDigits = _if_3(
                    _equalsSign_2(_radix, 10n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _plusSign_2(
                        _greaterThanSignGreaterThanSign_2(
                          _asterisk_2(
                            _hyphenMinus_2(_highBit_1(_q), 1n),
                            1233n,
                          ),
                          12n,
                        ),
                        1n,
                      );
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _quotient_2(_highBit_1(_q), _highBit_1(_radix));
                    }, []),
                  );
                  _total = _plusSign_2(_total, _nDigits);
                  _q = _quotient_2(_q, _raisedToInteger_2(_radix, _nDigits));
                  return (_lessThanSign_2(_q, _radix));
                }, []));
                return _if_3(
                  _equalsSign_2(_q, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _total;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(_total, 1n);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "radix"]),
], [
  ["oddPart"],
  ["n"],
  "eyA6biB8CgkJKG4gPSAwTCkuaWYgewoJCQkwTAoJCX0gewoJCQluIC8gKDJMIF4gbi5pbnRlZ2VyRXhwb25lbnQoMkwpKQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _n,
          _circumflexAccent_2(2n, _integerExponent_2(_n, 2n)),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["onesComplement"],
  ["self", "wordSize"],
  "eyA6c2VsZiA6d29yZFNpemUgfAoJCWxldCBhID0gc2VsZi50d29zQ29tcGxlbWVudCh3b3JkU2l6ZSk7CgkJKGEgPCAwTCkuaWYgewoJCQlhICsgMUwKCQl9IHsKCQkJYQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _wordSize) {
    /* Statements */
    let _a = _twosComplement_2(_self, _wordSize);
    return _if_3(
      _lessThanSign_2(_a, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_a, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _a;
      }, []),
    );
  }, ["self", "wordSize"]),
], [
  ["perfectDigitalInvariantFunction"],
  ["self", "base", "power"],
  "eyA6c2VsZiA6YmFzZSA6cG93ZXIgfAoJCWxldCBzdW0gPSAwTDsKCQl7CgkJCXNlbGYgPiAwTAoJCX0ud2hpbGVUcnVlIHsKCQkJc3VtIDo9IHN1bSArICgoc2VsZiAlIGJhc2UpIF4gcG93ZXIpOwoJCQlzZWxmIDo9IHNlbGYgLy8gYmFzZQoJCX07CgkJc3VtCgl9",
  sl.annotateFunction(function (_self, _base, _power) {
    /* Statements */
    let _sum = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_self, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _sum = _plusSign_2(
          _sum,
          _circumflexAccent_2(_percentSign_2(_self, _base), _power),
        );
        return _self = _solidusSolidus_2(_self, _base);
      }, []),
    );
    return _sum;
  }, ["self", "base", "power"]),
], [
  ["perfectDigitalInvariantSequence"],
  ["self", "base", "power"],
  "eyA6c2VsZiA6YmFzZSA6cG93ZXIgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQl7IGFuc3dlci5pbmNsdWRlcyhzZWxmKSB9LndoaWxlRmFsc2UgewoJCQlhbnN3ZXIuYWRkIShzZWxmKTsKCQkJc2VsZiA6PSBzZWxmLnBlcmZlY3REaWdpdGFsSW52YXJpYW50RnVuY3Rpb24oYmFzZSwgcG93ZXIpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _base, _power) {
    /* Statements */
    let _answer = [];
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_answer, _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _self);
        return _self = _perfectDigitalInvariantFunction_3(_self, _base, _power);
      }, []),
    );
    return _answer;
  }, ["self", "base", "power"]),
], [
  ["perfectNumber"],
  ["n"],
  "eyA6biB8CgkJWwoJCQk2TCwKCQkJMjhMLAoJCQk0OTZMLAoJCQk4MTI4TCwKCQkJMzM1NTAzMzZMLAoJCQk4NTg5ODY5MDU2TCwKCQkJMTM3NDM4NjkxMzI4TCwKCQkJMjMwNTg0MzAwODEzOTk1MjEyOEwsCgkJCTI2NTg0NTU5OTE1Njk4MzE3NDQ2NTQ2OTI2MTU5NTM4NDIxNzZMLAoJCQkxOTE1NjE5NDI2MDgyMzYxMDcyOTQ3OTMzNzgwODQzMDM2MzgxMzA5OTczMjE1NDgxNjkyMTZMCgkJXS5hdChuKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _at_2([
      6n,
      28n,
      496n,
      8128n,
      33550336n,
      8589869056n,
      137438691328n,
      2305843008139952128n,
      2658455991569831744654692615953842176n,
      191561942608236107294793378084303638130997321548169216n,
    ], _n);
  }, ["n"]),
], [
  ["perfectPower"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCA0TCkuaWYgewoJCQluaWwKCQl9IHsKCQkJbGV0IGEgPSBzZWxmLmZhY3RvckludGVnZXI7CgkJCWxldCBiID0gYS5jb2x1bW4oMkwpOwoJCQlsZXQgYyA9IGIuZ2NkOwoJCQkoYyA+IDFMKS5pZiB7CgkJCQlsZXQgZCA9IGEuY29sdW1uKDFMKTsKCQkJCVtkLnByb2R1Y3QsIGNdCgkJCX0gewoJCQkJbmlsCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 4n),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _factorInteger_1(_self);
        let _b = _column_2(_a, 2n);
        let _c = _gcd_1(_b);
        return _if_3(
          _greaterThanSign_2(_c, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _d = _column_2(_a, 1n);
            return [_product_1(_d), _c];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["positiveResidue"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJbGV0IG4gPSBzZWxmICUgbW9kdWx1czsKCQluLmlzWmVyby5pZiB7CgkJCW1vZHVsdXMKCQl9IHsKCQkJbgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    let _n = _percentSign_2(_self, _modulus);
    return _if_3(
      _isZero_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _modulus;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _n;
      }, []),
    );
  }, ["self", "modulus"]),
], [
  ["primitivePythagoreanTriples"],
  ["k"],
  "eyA6ayB8CgkJbGV0IG0gPSAoMkwgKiBrKSArIDFMOwoJCWxldCBuID0gKDJMICogKGsgXiAyTCkpICsgbTsKCQlsZXQgdCA9IFtbM0wsIDRMLCA1TF1dOwoJCWxldCBpID0gNEw7CgkJbGV0IGogPSA1TDsKCQl7CgkJCWkgPCBuCgkJfS53aGlsZVRydWUgewoJCQkoZ2NkKGksIGopID0gMUwpLmlmVHJ1ZSB7CgkJCQlsZXQgaCA9IHNxcnQoKGkgXiAyTCkgKyAoaiBeIDJMKSk7CgkJCQkoCgkJCQkJaC5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCQkJCWogPCBuCgkJCQkJfQoJCQkJKS5pZlRydWUgewoJCQkJCXQuYWRkIShbaSwgaiwgaC5MXSkKCQkJCX0KCQkJfTsKCQkJKGogPCBuKS5pZiB7CgkJCQlqIDo9IGogKyAyTAoJCQl9IHsKCQkJCWkgOj0gaSArIDFMOwoJCQkJaiA6PSBpICsgMUwKCQkJfQoJCX07CgkJdC5zZWxlY3QgeyA6cCB8CgkJCXBbMV0gPCBtCgkJfQoJfQ==",
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _m = _plusSign_2(_asterisk_2(2n, _k), 1n);
    let _n = _plusSign_2(_asterisk_2(2n, _circumflexAccent_2(_k, 2n)), _m);
    let _t = [[3n, 4n, 5n]];
    let _i = 4n;
    let _j = 5n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_gcd_2(_i, _j), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _h = _sqrt_1(
              _plusSign_2(
                _circumflexAccent_2(_i, 2n),
                _circumflexAccent_2(_j, 2n),
              ),
            );
            return _ifTrue_2(
              _ampersand_2(
                _isIntegerValuedNumber_1(_h),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSign_2(_j, _n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_t, [_i, _j, _L_1(_h)]);
              }, []),
            );
          }, []),
        );
        return _if_3(
          _lessThanSign_2(_j, _n),
          sl.annotateFunction(function () {
            /* Statements */
            return _j = _plusSign_2(_j, 2n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _i = _plusSign_2(_i, 1n);
            return _j = _plusSign_2(_i, 1n);
          }, []),
        );
      }, []),
    );
    return _select_2(
      _t,
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _lessThanSign_2(_at_2(_p, 1n), _m);
      }, ["p"]),
    );
  }, ["k"]),
], [
  ["printStringHexadecimal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYWRpeFN0cmluZygxNkwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _radixString_2(_self, 16n);
  }, ["self"]),
], [
  ["quadraticNonresidues"],
  ["p"],
  "eyA6cCB8CgkJMkwudG8ocCAtIDFMKS5yZWplY3QgeyA6cSB8CgkJCWlzUXVhZHJhdGljUmVzaWR1ZShxLCBwKQoJCX0KCX0=",
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _reject_2(
      _to_2(2n, _hyphenMinus_2(_p, 1n)),
      sl.annotateFunction(function (_q) {
        /* Statements */
        return _isQuadraticResidue_2(_q, _p);
      }, ["q"]),
    );
  }, ["p"]),
], [
  ["quadraticResidues"],
  ["p"],
  "eyA6cCB8CgkJMUwudG8ocCAtIDFMKS5zZWxlY3QgeyA6cSB8CgkJCWlzUXVhZHJhdGljUmVzaWR1ZShxLCBwKQoJCX0KCX0=",
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _select_2(
      _to_2(1n, _hyphenMinus_2(_p, 1n)),
      sl.annotateFunction(function (_q) {
        /* Statements */
        return _isQuadraticResidue_2(_q, _p);
      }, ["q"]),
    );
  }, ["p"]),
], [
  ["ramanujanTau"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSA2NS83NTYgKiBkaXZpc29yU2lnbWEoMTFMLCBuKTsKCQlsZXQgYiA9IDY5MS83NTYgKiBkaXZpc29yU2lnbWEoNUwsIG4pOwoJCWxldCBjID0gNjkxLzMgKiAxTC50byhuIC0gMUwpLnN1bSB7IDprIHwKCQkJZGl2aXNvclNpZ21hKDVMLCBrKSAqIGRpdmlzb3JTaWdtYSg1TCwgbiAtIGspCgkJfTsKCQlhICsgYiAtIGMKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _asterisk_2(_Fraction_2(65n, 756n), _divisorSigma_2(11n, _n));
    let _b = _asterisk_2(_Fraction_2(691n, 756n), _divisorSigma_2(5n, _n));
    let _c = _asterisk_2(
      _Fraction_2(691n, 3n),
      _sum_2(
        _to_2(1n, _hyphenMinus_2(_n, 1n)),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(
            _divisorSigma_2(5n, _k),
            _divisorSigma_2(5n, _hyphenMinus_2(_n, _k)),
          );
        }, ["k"]),
      ),
    );
    return _hyphenMinus_2(_plusSign_2(_a, _b), _c);
  }, ["n"]),
], [
  ["ramanujansSum"],
  ["q", "n"],
  "eyA6cSA6biB8CgkJMUwudG8ocSkuc3VtIHsgOmEgfAoJCQkoYS5nY2QocSkgPSAxTCkuaWYgewoJCQkJKDJJLnBpICogKGEgLyBxKSAqIG4pLmV4cAoJCQl9IHsKCQkJCTBKMAoJCQl9CgkJfS5yZWFsLnJvdW5kCgl9",
  sl.annotateFunction(function (_q, _n) {
    /* Statements */
    return _round_1(
      _real_1(_sum_2(
        _to_2(1n, _q),
        sl.annotateFunction(function (_a) {
          /* Statements */
          return _if_3(
            _equalsSign_2(_gcd_2(_a, _q), 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _exp_1(
                _asterisk_2(
                  _asterisk_2(_pi_1(_Complex_2(0.0, 2.0)), _solidus_2(_a, _q)),
                  _n,
                ),
              );
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _Complex_2(0.0, 0.0);
            }, []),
          );
        }, ["a"]),
      )),
    );
  }, ["q", "n"]),
], [
  ["reducedResidueSystem"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwudG8oc2VsZiAtIDFMKS5zZWxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guaXNDb3ByaW1lKHNlbGYpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(
      _to_2(0n, _hyphenMinus_2(_self, 1n)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _isCoprime_2(_each, _self);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["romanDigitsForOn"],
  ["self", "digits", "base", "aCollection"],
  "eyA6c2VsZiA6ZGlnaXRzIDpiYXNlIDphQ29sbGVjdGlvbiB8CgkJbGV0IG4gPSBzZWxmICUgKGJhc2UgKiAxMEwpIC8vIGJhc2U7CgkJKG4gPSA5TCkuaWYgewoJCQlhQ29sbGVjdGlvbi5hZGRBbGwhKFtkaWdpdHMubGFzdCwgZGlnaXRzLmZpcnN0XSkKCQl9IHsKCQkJKG4gPSA0TCkuaWYgewoJCQkJYUNvbGxlY3Rpb24uYWRkQWxsIShbZGlnaXRzLmxhc3QsIGRpZ2l0cy5zZWNvbmRdKQoJCQl9IHsKCQkJCShuID4gNEwpLmlmVHJ1ZSB7CgkJCQkJYUNvbGxlY3Rpb24uYWRkIShkaWdpdHMuc2Vjb25kKQoJCQkJfTsKCQkJCShuICUgNUwpLnRpbWVzUmVwZWF0IHsKCQkJCQlhQ29sbGVjdGlvbi5hZGQhKGRpZ2l0cy5sYXN0KQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _digits, _base, _aCollection) {
    /* Statements */
    let _n = _solidusSolidus_2(
      _percentSign_2(_self, _asterisk_2(_base, 10n)),
      _base,
    );
    return _if_3(
      _equalsSign_2(_n, 9n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addAllInPlace_2(_aCollection, [
          _last_1(_digits),
          _first_1(_digits),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 4n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addAllInPlace_2(_aCollection, [
              _last_1(_digits),
              _second_1(_digits),
            ]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _greaterThanSign_2(_n, 4n),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_aCollection, _second_1(_digits));
              }, []),
            );
            return _timesRepeat_2(
              _percentSign_2(_n, 5n),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_aCollection, _last_1(_digits));
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "digits", "base", "aCollection"]),
], [
  ["romanDigitsOn"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWxldCBpbnRlZ2VyID0gc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJYUNvbGxlY3Rpb24uYWRkISgnLScuYXNjaWlWYWx1ZSk7CgkJCXNlbGYubmVnYXRlCgkJfSB7CgkJCXNlbGYKCQl9OwoJCShpbnRlZ2VyIC8vIDEwMDBMKS50aW1lc1JlcGVhdCB7CgkJCWFDb2xsZWN0aW9uLmFkZCEoJ00nLmFzY2lpVmFsdWUpCgkJfTsKCQlpbnRlZ2VyLnJvbWFuRGlnaXRzRm9yT24oJ01EQycuYXNjaWlCeXRlQXJyYXksIDEwMEwsIGFDb2xsZWN0aW9uKTsKCQlpbnRlZ2VyLnJvbWFuRGlnaXRzRm9yT24oJ0NMWCcuYXNjaWlCeXRlQXJyYXksIDEwTCwgYUNvbGxlY3Rpb24pOwoJCWludGVnZXIucm9tYW5EaWdpdHNGb3JPbignWFZJJy5hc2NpaUJ5dGVBcnJheSwgMUwsIGFDb2xsZWN0aW9uKQoJfQ==",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    let _integer = _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_aCollection, _asciiValue_1("-"));
        return _negate_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
    _timesRepeat_2(
      _solidusSolidus_2(_integer, 1000n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_aCollection, _asciiValue_1("M"));
      }, []),
    );
    _romanDigitsForOn_4(_integer, _asciiByteArray_1("MDC"), 100n, _aCollection);
    _romanDigitsForOn_4(_integer, _asciiByteArray_1("CLX"), 10n, _aCollection);
    return _romanDigitsForOn_4(
      _integer,
      _asciiByteArray_1("XVI"),
      1n,
      _aCollection,
    );
  }, ["self", "aCollection"]),
], [
  ["romanNumeral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQknTicKCQl9IHsKCQkJeyA6YUNvbGxlY3Rpb24gfAoJCQkJcm9tYW5EaWdpdHNPbihzZWxmLCBhQ29sbGVjdGlvbikKCQkJfS5hc2NpaVN0cmluZ0J1aWxkZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return "N";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _asciiStringBuilder_1(
          sl.annotateFunction(function (_aCollection) {
            /* Statements */
            return _romanDigitsOn_2(_self, _aCollection);
          }, ["aCollection"]),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["rudinShapiro"],
  ["n"],
  "eyA6biB8CgkJbGV0IGIgPSBuLmludGVnZXJEaWdpdHMoMkwpOwoJCWxldCBrID0gYi5zaXplOwoJCS0xTCBeIDFMLnRvKGsgLSAxTCkuc3VtIHsgOmkgfAoJCQliW2ldICogYltpICsgMUxdCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _b = _integerDigits_2(_n, 2n);
    let _k = _size_1(_b);
    return _circumflexAccent_2(
      -1n,
      _sum_2(
        _to_2(1n, _hyphenMinus_2(_k, 1n)),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _asterisk_2(_at_2(_b, _i), _at_2(_b, _plusSign_2(_i, 1n)));
        }, ["i"]),
      ),
    );
  }, ["n"]),
], [
  ["rulerFunction"],
  ["n"],
  "eyA6biB8CgkJKDJMICogbikuaW50ZWdlckV4cG9uZW50KDJMKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerExponent_2(_asterisk_2(2n, _n), 2n);
  }, ["n"]),
], [
  ["signedGcd"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKAoJCQlzZWxmLmlzTmVnYXRpdmUgJiB7CgkJCQlhTnVtYmVyLmlzTmVnYXRpdmUKCQkJfQoJCSkuaWYgewoJCQlzZWxmLm5lZ2F0ZS5nY2QoYU51bWJlci5uZWdhdGUpLm5lZ2F0ZQoJCX0gewoJCQlzZWxmLmdjZChhTnVtYmVyKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isNegative_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _isNegative_1(_aNumber);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_gcd_2(_negate_1(_self), _negate_1(_aNumber)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _gcd_2(_self, _aNumber);
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["signedLcm"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKAoJCQlzZWxmLmlzTmVnYXRpdmUgfCB7CgkJCQlhTnVtYmVyLmlzTmVnYXRpdmUKCQkJfQoJCSkuaWYgewoJCQlzZWxmLmFicy5sY20oYU51bWJlci5hYnMpLm5lZ2F0ZQoJCX0gewoJCQlzZWxmLmxjbShhTnVtYmVyKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isNegative_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _isNegative_1(_aNumber);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_lcm_2(_abs_1(_self), _abs_1(_aNumber)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _lcm_2(_self, _aNumber);
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["squareFreePart"],
  ["n"],
  "eyA6biB8CgkJbGV0IFtwLCBlXSA9IG4uZmFjdG9ySW50ZWdlci50cmFuc3Bvc2U7CgkJKHAgXiAoZSAlIDJMKSkucHJvZHVjdAoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(_transpose_1(_factorInteger_1(_n)), 2n);
    let _p = _at_2(__SplVar10, 1n);
    let _e = _at_2(__SplVar10, 2n);
    return _product_1(_circumflexAccent_2(_p, _percentSign_2(_e, 2n)));
  }, ["n"]),
], [
  ["squarePyramidalNumber"],
  ["n"],
  "eyA6biB8CgkJKG4gKiAobiArIDFMKSAqICgoMkwgKiBuKSArIDFMKSkgLy8gNkwKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _solidusSolidus_2(
      _asterisk_2(
        _asterisk_2(_n, _plusSign_2(_n, 1n)),
        _plusSign_2(_asterisk_2(2n, _n), 1n),
      ),
      6n,
    );
  }, ["n"]),
], [
  ["squaresR"],
  ["d", "n"],
  "eyA6ZCA6biB8CgkJKG4gPSAwTCkuaWYgewoJCQkxTAoJCX0gewoJCQlkLmNhc2VPZigKCQkJCVsKCQkJCQkxTCAtPiB7CgkJCQkJCW4uc3FydC5pc0ludGVnZXJWYWx1ZWROdW1iZXIuYm9vbGUgKiAyTAoJCQkJCX0sCgkJCQkJMkwgLT4gewoJCQkJCQlsZXQgZiA9IHsgOmMgfAoJCQkJCQkJbi5kaXZpc29ycy5jb3VudCB7IDp4IHwKCQkJCQkJCQkoeCAlIDRMKSA9IGMKCQkJCQkJCX0KCQkJCQkJfTsKCQkJCQkJNEwgKiAoZigxTCkgLSBmKDNMKSkKCQkJCQl9LAoJCQkJCTNMIC0+IHsKCQkJCQkJbGV0IG0gPSBuLmludGVnZXJTcXVhcmVSb290ICsgMUw7CgkJCQkJCTJMLnNxdWFyZXNSKG4pICsgKAoJCQkJCQkJMUw6bS5zdW0geyA6ayB8CgkJCQkJCQkJMkwuc3F1YXJlc1IobiAtIChrIF4gMkwpKQoJCQkJCQkJfSA8PCAxTAoJCQkJCQkpCgkJCQkJfSwKCQkJCQk0TCAtPiB7CgkJCQkJCThMICogbi5kaXZpc29ycy5zZWxlY3QgeyA6eCB8CgkJCQkJCQl4LmRpdmlzaWJsZSg0TCkubm90CgkJCQkJCX0uc3VtCgkJCQkJfQoJCQkJXQoJCQkpIHsKCQkJCWQuZXJyb3IoJ3NxdWFyZXNSOiBk4omgezEsMiw0fScpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_d, _n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_3(
          _d,
          [
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  _boole_1(_isIntegerValuedNumber_1(_sqrt_1(_n))),
                  2n,
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              2n,
              sl.annotateFunction(function () {
                /* Statements */
                let _f_1 = sl.annotateFunction(function (_c) {
                  /* Statements */
                  return _count_2(
                    _divisors_1(_n),
                    sl.annotateFunction(function (_x) {
                      /* Statements */
                      return _equalsSign_2(_percentSign_2(_x, 4n), _c);
                    }, ["x"]),
                  );
                }, ["c"]);
                sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
                return _asterisk_2(4n, _hyphenMinus_2(_f_1(1n), _f_1(3n)));
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              3n,
              sl.annotateFunction(function () {
                /* Statements */
                let _m = _plusSign_2(_integerSquareRoot_1(_n), 1n);
                return _plusSign_2(
                  _squaresR_2(2n, _n),
                  _lessThanSignLessThanSign_2(
                    _sum_2(
                      _Range_2(1n, _m),
                      sl.annotateFunction(function (_k) {
                        /* Statements */
                        return _squaresR_2(
                          2n,
                          _hyphenMinus_2(_n, _circumflexAccent_2(_k, 2n)),
                        );
                      }, ["k"]),
                    ),
                    1n,
                  ),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              4n,
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  8n,
                  _sum_1(
                    _select_2(
                      _divisors_1(_n),
                      sl.annotateFunction(function (_x) {
                        /* Statements */
                        return _not_1(_divisible_2(_x, 4n));
                      }, ["x"]),
                    ),
                  ),
                );
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_d, "squaresR: d≠{1,2,4}");
          }, []),
        );
      }, []),
    );
  }, ["d", "n"]),
], [
  ["subdivide"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmFuZ2UoMC8xLCAxLzEsIEZyYWN0aW9uKDFMLCBzZWxmKSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Range_3(
      _Fraction_2(0n, 1n),
      _Fraction_2(1n, 1n),
      _Fraction_2(1n, _self),
    );
  }, ["self"]),
], [
  ["ternaryExpansion"],
  ["n"],
  "eyA6biB8CgkJbi5pbnRlZ2VyRGlnaXRzKDNMKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerDigits_2(_n, 3n);
  }, ["n"]),
], [
  ["theodorusSpiral"],
  ["n"],
  "eyA6biB8CgkJbGV0IHRoZXRhID0gMC4wOwoJCTEudG9Db2xsZWN0KG4pIHsgOmkgfAoJCQlsZXQgciA9IGkuc3FydDsKCQkJbGV0IHAgPSBbciwgdGhldGFdOwoJCQl0aGV0YSA6PSB0aGV0YSArICgxLjAgLyByKS5hcmNUYW47CgkJCXAuZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _theta = 0.0;
    return _toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _r = _sqrt_1(_i);
        let _p = [_r, _theta];
        _theta = _plusSign_2(_theta, _arcTan_1(_solidus_2(1.0, _r)));
        return _fromPolarCoordinates_1(_p);
      }, ["i"]),
    );
  }, ["n"]),
], [
  ["threeDigitName"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHVuaXRzID0gWwoJCQknb25lJywgJ3R3bycsICd0aHJlZScsICdmb3VyJywgJ2ZpdmUnLAoJCQknc2l4JywgJ3NldmVuJywgJ2VpZ2h0JywgJ25pbmUnLCAndGVuJywKCQkJJ2VsZXZlbicsICd0d2VsdmUnLCAndGhpcnRlZW4nLCAnZm91cnRlZW4nLCAnZmlmdGVlbicsCgkJCSdzaXh0ZWVuJywgJ3NldmVudGVlbicsICdlaWdodGVlbicsICduaW5ldGVlbicKCQldOwoJCWxldCBkZWNhZGVzID0gWwoJCQkndHdlbnR5JywgJ3RoaXJ0eScsICdmb3J0eScsICdmaWZ0eScsCgkJCSdzaXh0eScsICdzZXZlbnR5JywgJ2VpZ2h0eScsICduaW5ldHknCgkJXTsKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJbGV0IGFuc3dlciA9IG5pbDsKCQkJKHNlbGYgPSAwTCkuaWZUcnVlIHsKCQkJCScnLnJldHVybgoJCQl9OwoJCQkoc2VsZiA+IDk5TCkuaWZUcnVlIHsKCQkJCWFuc3dlciA6PSAodW5pdHNbc2VsZiAvLyAxMDBMXSkgKysnIGh1bmRyZWQnOwoJCQkJKChzZWxmICUgMTAwTCkgPSAwKS5pZkZhbHNlIHsKCQkJCQlhbnN3ZXIgOj0gYW5zd2VyICsrICcgJyArKyAoc2VsZiAlIDEwMEwpLnRocmVlRGlnaXROYW1lCgkJCQl9OwoJCQkJYW5zd2VyLnJldHVybgoJCQl9OwoJCQkoc2VsZiA8IDIwTCkuaWZUcnVlIHsKCQkJCXVuaXRzW3NlbGZdLnJldHVybgoJCQl9OwoJCQlhbnN3ZXIgOj0gZGVjYWRlc1tzZWxmIC8vIDEwTCAtIDFMXTsKCQkJKChzZWxmICUgMTBMKSA9IDBMKS5pZkZhbHNlIHsKCQkJCWFuc3dlciA6PSBhbnN3ZXIgKysgJy0nICsrICh1bml0c1tzZWxmICUgMTBMXSkKCQkJfTsKCQkJYW5zd2VyLnJldHVybgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _units = [
      "one",
      "two",
      "three",
      "four",
      "five",
      "six",
      "seven",
      "eight",
      "nine",
      "ten",
      "eleven",
      "twelve",
      "thirteen",
      "fourteen",
      "fifteen",
      "sixteen",
      "seventeen",
      "eighteen",
      "nineteen",
    ];
    let _decades = [
      "twenty",
      "thirty",
      "forty",
      "fifty",
      "sixty",
      "seventy",
      "eighty",
      "ninety",
    ];
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _answer = null;
      _ifTrue_2(
        _equalsSign_2(_self, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1("");
        }, []),
      );
      _ifTrue_2(
        _greaterThanSign_2(_self, 99n),
        sl.annotateFunction(function () {
          /* Statements */
          _answer = _plusSignPlusSign_2(
            _at_2(_units, _solidusSolidus_2(_self, 100n)),
            " hundred",
          );
          _ifFalse_2(
            _equalsSign_2(_percentSign_2(_self, 100n), 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _answer = _plusSignPlusSign_2(
                _plusSignPlusSign_2(_answer, " "),
                _threeDigitName_1(_percentSign_2(_self, 100n)),
              );
            }, []),
          );
          return _return_1(_answer);
        }, []),
      );
      _ifTrue_2(
        _lessThanSign_2(_self, 20n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(_at_2(_units, _self));
        }, []),
      );
      _answer = _at_2(
        _decades,
        _hyphenMinus_2(_solidusSolidus_2(_self, 10n), 1n),
      );
      _ifFalse_2(
        _equalsSign_2(_percentSign_2(_self, 10n), 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _answer = _plusSignPlusSign_2(
            _plusSignPlusSign_2(_answer, "-"),
            _at_2(_units, _percentSign_2(_self, 10n)),
          );
        }, []),
      );
      return _return_1(_answer);
    }, ["return/1"]));
  }, ["self"]),
], [
  ["timesRepeat"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCWxldCByZW1haW5pbmcgPSBzZWxmOwoJCXsKCQkJcmVtYWluaW5nID4gMEwKCQl9LndoaWxlVHJ1ZSB7CgkJCWFGdW5jdGlvbigpOwoJCQlyZW1haW5pbmcgOj0gcmVtYWluaW5nIC0gMUwKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    let _remaining = _self;
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_remaining, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aFunction_0();
        return _remaining = _hyphenMinus_2(_remaining, 1n);
      }, []),
    );
  }, ["self", "aFunction/0"]),
], [
  ["toCollect"],
  ["start", "end", "aFunction/1"],
  "eyA6c3RhcnQgOmVuZCA6YUZ1bmN0aW9uLzEgfAoJCWxldCBzaXplID0gZW5kIC0gc3RhcnQgKyAxTDsKCQkoc2l6ZSA8IDFMKS5pZiB7CgkJCVtdCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBMaXN0KHNpemUsIG5pbCk7CgkJCWxldCBpID0gMUw7CgkJCWxldCBqID0gc3RhcnQ7CgkJCXsKCQkJCWkgPD0gc2l6ZQoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlhbnN3ZXJbaV0gOj0gYUZ1bmN0aW9uKGopOwoJCQkJaSA6PSBpICsgMUw7CgkJCQlqIDo9IGogKyAxTAoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_start, _end, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _start, _end, _aFunction_1",
    ); /* Statements */
    let _size = _plusSign_2(_hyphenMinus_2(_end, _start), 1n);
    return _if_3(
      _lessThanSign_2(_size, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _List_2(_size, null);
        let _i = 1n;
        let _j = _start;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_i, _size);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_answer, _i, _aFunction_1(_j));
            _i = _plusSign_2(_i, 1n);
            return _j = _plusSign_2(_j, 1n);
          }, []),
        );
        return _answer;
      }, []),
    );
  }, ["start", "end", "aFunction/1"]),
], [
  ["tonelliShanksAlgorithm"],
  ["n", "p"],
  "eyA6biA6cCB8CgkJKGxlZ2VuZHJlU3ltYm9sKG4sIHApICE9IDFMKS5pZiB7CgkJCVtuLCBwXS5lcnJvcigndG9uZWxsaVNoYW5rc0FsZ29yaXRobTogbm90IHNxdWFyZScpCgkJfSB7CgkJCWxldCBxID0gcCAtIDFMOwoJCQlsZXQgcyA9IDBMOwoJCQl7IHEuaXNFdmVuIH0ud2hpbGVUcnVlIHsKCQkJCXEgOj0gcSAvIDJMOwoJCQkJcyA6PSBzICsgMUwKCQkJfTsKCQkJKHMgPSAxTCkuaWYgewoJCQkJcG93ZXJNb2QobiwgKHAgKyAxTCkgLyA0TCwgcCkKCQkJfSB7CgkJCQlsZXQgeiA9IDJMOwoJCQkJbGV0IG0gPSBzOwoJCQkJewoJCQkJCXogPCBwICYgewoJCQkJCQlsZWdlbmRyZVN5bWJvbCh6LCBwKSAhPSAtMUwKCQkJCQl9CgkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJeiA6PSB6ICsgMUwKCQkJCX07CgkJCQlsZXQgYyA9IHBvd2VyTW9kKHosIHEsIHApOwoJCQkJbGV0IHIgPSBwb3dlck1vZChuLCAocSArIDFMKSAvIDJMLCBwKTsKCQkJCWxldCB0ID0gcG93ZXJNb2QobiwgcSwgcCk7CgkJCQl7CgkJCQkJKHQgLSAxTCkgJSBwICE9IDBMCgkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJbGV0IHQyID0gKHQgXiAyTCkgJSBwOwoJCQkJCWxldCBpID0gMUw7CgkJCQkJewoJCQkJCQlpIDwgbSAmIHsKCQkJCQkJCSh0MiAtIDFMKSAlIHAgIT0gMEwKCQkJCQkJfQoJCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQkJdDIgOj0gKHQyIF4gMkwpICUgcDsKCQkJCQkJaSA6PSBpICsgMUwKCQkJCQl9OwoJCQkJCWxldCBiID0gcG93ZXJNb2QoYywgMkwgXiAobSAtIGkgLSAxTCksIHApOwoJCQkJCXIgOj0gKHIgKiBiKSAlIHA7CgkJCQkJYyA6PSAoYiBeIDJMKSAlIHA7CgkJCQkJdCA6PSAodCAqIGMpICUgcDsKCQkJCQltIDo9IGkKCQkJCX07CgkJCQlyCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_n, _p) {
    /* Statements */
    return _if_3(
      _exclamationMarkEqualsSign_2(_legendreSymbol_2(_n, _p), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_n, _p], "tonelliShanksAlgorithm: not square");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _q = _hyphenMinus_2(_p, 1n);
        let _s = 0n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isEven_1(_q);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _q = _solidus_2(_q, 2n);
            return _s = _plusSign_2(_s, 1n);
          }, []),
        );
        return _if_3(
          _equalsSign_2(_s, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _powerMod_3(_n, _solidus_2(_plusSign_2(_p, 1n), 4n), _p);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _z = 2n;
            let _m = _s;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSign_2(_z, _p),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _exclamationMarkEqualsSign_2(
                      _legendreSymbol_2(_z, _p),
                      -1n,
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _z = _plusSign_2(_z, 1n);
              }, []),
            );
            let _c = _powerMod_3(_z, _q, _p);
            let _r = _powerMod_3(_n, _solidus_2(_plusSign_2(_q, 1n), 2n), _p);
            let _t = _powerMod_3(_n, _q, _p);
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _exclamationMarkEqualsSign_2(
                  _percentSign_2(_hyphenMinus_2(_t, 1n), _p),
                  0n,
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _t2 = _percentSign_2(_circumflexAccent_2(_t, 2n), _p);
                let _i = 1n;
                _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _ampersand_2(
                      _lessThanSign_2(_i, _m),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _exclamationMarkEqualsSign_2(
                          _percentSign_2(_hyphenMinus_2(_t2, 1n), _p),
                          0n,
                        );
                      }, []),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _t2 = _percentSign_2(_circumflexAccent_2(_t2, 2n), _p);
                    return _i = _plusSign_2(_i, 1n);
                  }, []),
                );
                let _b = _powerMod_3(
                  _c,
                  _circumflexAccent_2(
                    2n,
                    _hyphenMinus_2(_hyphenMinus_2(_m, _i), 1n),
                  ),
                  _p,
                );
                _r = _percentSign_2(_asterisk_2(_r, _b), _p);
                _c = _percentSign_2(_circumflexAccent_2(_b, 2n), _p);
                _t = _percentSign_2(_asterisk_2(_t, _c), _p);
                return _m = _i;
              }, []),
            );
            return _r;
          }, []),
        );
      }, []),
    );
  }, ["n", "p"]),
], [
  ["totientSummatoryFunction"],
  ["n"],
  "eyA6biB8CgkJMUwudG8obikuc3VtKGV1bGVyUGhpLzEpCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_2(_to_2(1n, _n), _eulerPhi_1);
  }, ["n"]),
], [
  ["twosComplement"],
  ["self", "wordSize"],
  "eyA6c2VsZiA6d29yZFNpemUgfAoJCWxldCBtID0gMkwgXiB3b3JkU2l6ZTsKCQlsZXQgdSA9IHNlbGYgJSBtOwoJCSh1ID49IChtIC8gMkwpKS5pZiB7CgkJCXUgLSBtCgkJfSB7CgkJCXUKCQl9Cgl9",
  sl.annotateFunction(function (_self, _wordSize) {
    /* Statements */
    let _m = _circumflexAccent_2(2n, _wordSize);
    let _u = _percentSign_2(_self, _m);
    return _if_3(
      _greaterThanSignEqualsSign_2(_u, _solidus_2(_m, 2n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_u, _m);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _u;
      }, []),
    );
  }, ["self", "wordSize"]),
], [
  ["twosComplementBitwise"],
  ["self", "wordSize"],
  "eyA6c2VsZiA6d29yZFNpemUgfAoJCWxldCBiaXRNYXNrID0gKDFMIDw8IHdvcmRTaXplKSAtIDFMOwoJCWxldCBzaWduQml0ID0gMUwgPDwgKHdvcmRTaXplIC0gMUwpOwoJCWxldCBuID0gc2VsZi5iaXRBbmQoYml0TWFzayk7CgkJKG4uYml0QW5kKHNpZ25CaXQpICE9IDBMKS5pZiB7CgkJCW4gLSAoMUwgPDwgd29yZFNpemUpCgkJfSB7CgkJCW4KCQl9Cgl9",
  sl.annotateFunction(function (_self, _wordSize) {
    /* Statements */
    let _bitMask = _hyphenMinus_2(
      _lessThanSignLessThanSign_2(1n, _wordSize),
      1n,
    );
    let _signBit = _lessThanSignLessThanSign_2(
      1n,
      _hyphenMinus_2(_wordSize, 1n),
    );
    let _n = _bitAnd_2(_self, _bitMask);
    return _if_3(
      _exclamationMarkEqualsSign_2(_bitAnd_2(_n, _signBit), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_n, _lessThanSignLessThanSign_2(1n, _wordSize));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _n;
      }, []),
    );
  }, ["self", "wordSize"]),
], [
  ["unaryExpansion"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Bvc2l0aXZlSW50ZWdlci5pZiB7CgkJCUxpc3Qoc2VsZiwgMUwpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3VuYXJ5RXhwYW5zaW9uJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPositiveInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _List_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "unaryExpansion");
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedLcm"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJKAoJCQlhID0gMEwgfCB7CgkJCQliID0gMEwKCQkJfQoJCSkuaWYgewoJCQkwTAoJCX0gewoJCQlsZXQgYWIgPSBhICogYjsKCQkJewoJCQkJYiA9IDBMCgkJCX0ud2hpbGVGYWxzZSB7CgkJCQlsZXQgYyA9IGI7CgkJCQliIDo9IGEgJSBjOwoJCQkJYSA6PSBjCgkJCX07CgkJCShhYiAvLyBhKS5hYnMKCQl9Cgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _equalsSign_2(_a, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_b, 0n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _ab = _asterisk_2(_a, _b);
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_b, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _c = _b;
            _b = _percentSign_2(_a, _c);
            return _a = _c;
          }, []),
        );
        return _abs_1(_solidusSolidus_2(_ab, _a));
      }, []),
    );
  }, ["a", "b"]),
], [
  ["unitaryDivisors"],
  ["n"],
  "eyA6biB8CgkJbi5kaXZpc29ycy5zZWxlY3QgeyA6ZCB8CgkJCWQuZ2NkKG4gLy8gZCkgPSAxTAoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _select_2(
      _divisors_1(_n),
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _equalsSign_2(_gcd_2(_d, _solidusSolidus_2(_n, _d)), 1n);
      }, ["d"]),
    );
  }, ["n"]),
], [
  ["unitaryPhi"],
  ["n"],
  "eyA6biB8CgkJKG4gPSAxTCkuaWYgewoJCQkxTAoJCX0gewoJCQluLmZhY3RvckludGVnZXIucHJvZHVjdCB7IDp4IHwKCQkJCWxldCBbcCwgZV0gPSB4OwoJCQkJcCBeIGUgLSAxTAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _product_2(
          _factorInteger_1(_n),
          sl.annotateFunction(function (_x) {
            /* Statements */
            let __SplVar11 = _assertIsOfSize_2(_x, 2n);
            let _p = _at_2(__SplVar11, 1n);
            let _e = _at_2(__SplVar11, 2n);
            return _hyphenMinus_2(_circumflexAccent_2(_p, _e), 1n);
          }, ["x"]),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["unusedIntegerSquareRoot"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAwTCkuaWYgewoJCQlzZWxmLmVycm9yKCdpbnRlZ2VyU3F1YXJlUm9vdDogbmVnYXRpdmUnKQoJCX0gewoJCQlsZXQgeCA9IHNlbGY7CgkJCWxldCB6ID0gc2VsZjsKCQkJbGV0IHIgPSBzZWxmLnplcm87CgkJCWxldCBxID0gc2VsZi5vbmU7CgkJCXsKCQkJCXEgPD0geAoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlxIDo9IHEuYml0U2hpZnRMZWZ0KDJMKQoJCQl9OwoJCQl7CgkJCQlxID4gMUwKCQkJfS53aGlsZVRydWUgewoJCQkJbGV0IHQgPSB4IC0gcjsKCQkJCXEgOj0gcS5iaXRTaGlmdFJpZ2h0KDJMKTsKCQkJCXQgOj0gdCAtIHE7CgkJCQlyIDo9IHIuYml0U2hpZnRSaWdodCgxTCk7CgkJCQkodCA+PSAwTCkuaWZUcnVlIHsKCQkJCQl4IDo9IHQ7CgkJCQkJciA6PSByICsgcQoJCQkJfQoJCQl9OwoJCQlyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "integerSquareRoot: negative");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _self;
        let _z = _self;
        let _r = _zero_1(_self);
        let _q = _one_1(_self);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_q, _x);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _q = _bitShiftLeft_2(_q, 2n);
          }, []),
        );
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_q, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _t = _hyphenMinus_2(_x, _r);
            _q = _bitShiftRight_2(_q, 2n);
            _t = _hyphenMinus_2(_t, _q);
            _r = _bitShiftRight_2(_r, 1n);
            return _ifTrue_2(
              _greaterThanSignEqualsSign_2(_t, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _x = _t;
                return _r = _plusSign_2(_r, _q);
              }, []),
            );
          }, []),
        );
        return _r;
      }, []),
    );
  }, ["self"]),
], [
  ["withoutTrailingZeroes"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAvLyAoMTBMIF4gc2VsZi5pbnRlZ2VyRXhwb25lbnQoMTBMKSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidusSolidus_2(
      _self,
      _circumflexAccent_2(10n, _integerExponent_2(_self, 10n)),
    );
  }, ["self"]),
], [
  ["wrapIndex"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJc2VsZiAtIDFMICUgc2l6ZSArIDFMCgl9",
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _plusSign_2(_percentSign_2(_hyphenMinus_2(_self, 1n), _size), 1n);
  }, ["self", "size"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "IntegerFunctions", [[
  ["digitAt"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJKG4gPSAxTCkuaWYgewoJCQkoc2VsZiA8IDBMKS5pZiB7CgkJCQktMjU2TCAtIHNlbGYuYml0QW5kKDI1NUwpCgkJCX0gewoJCQkJc2VsZi5iaXRBbmQoMjU1TCkKCQkJfQoJCX0gewoJCQkoc2VsZiA8IDBMKS5pZiB7CgkJCQkoLTI1NkwgLSBzZWxmLmJpdFNoaWZ0KC04TCkgKyAxTCkuZGlnaXRBdChuIC0gMUwpCgkJCX0gewoJCQkJc2VsZi5iaXRTaGlmdCg4TCAtIG4uYml0U2hpZnQoM0wpKS5iaXRBbmQoMjU1TCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_self, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(-256n, _bitAnd_2(_self, 255n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _bitAnd_2(_self, 255n);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_self, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _digitAt_2(
              _plusSign_2(_hyphenMinus_2(-256n, _bitShift_2(_self, -8n)), 1n),
              _hyphenMinus_2(_n, 1n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _bitAnd_2(
              _bitShift_2(_self, _hyphenMinus_2(8n, _bitShift_2(_n, 3n))),
              255n,
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "n"]),
], [
  ["digitLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxlbmd0aCA9IDFMOwoJCShzZWxmIDwgLTI1NUwpLmlmVHJ1ZSB7CgkJCWxlbmd0aCA6PSAyTDsKCQkJc2VsZiA6PSAoLTI1NkwgLSBzZWxmLmJpdFNoaWZ0KC04TCkpICsgMUwKCQl9OwoJCXsKCQkJc2VsZiA+IDI1NUwKCQl9LndoaWxlVHJ1ZSB7CgkJCXNlbGYgOj0gc2VsZi5iaXRTaGlmdCgtOEwpOwoJCQlsZW5ndGggOj0gbGVuZ3RoICsgMUwKCQl9OwoJCWxlbmd0aAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _length = 1n;
    _ifTrue_2(
      _lessThanSign_2(_self, -255n),
      sl.annotateFunction(function () {
        /* Statements */
        _length = 2n;
        return _self = _plusSign_2(
          _hyphenMinus_2(-256n, _bitShift_2(_self, -8n)),
          1n,
        );
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_self, 255n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _self = _bitShift_2(_self, -8n);
        return _length = _plusSign_2(_length, 1n);
      }, []),
    );
    return _length;
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "IntegerFunctions", [[
  ["binaryRunLengthDecode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJMEwKCQl9IHsKCQkJbGV0IGsgPSBzZWxmLnNpemU7CgkJCWxldCBiID0gWzFMIDBMXS5yZXNoYXBlKFtrXSk7CgkJCWIucmVwbGljYXRlKHNlbGYpLmJpbmFyeUNvbnRyYWN0aW9uCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _size_1(_self);
        let _b = _reshape_2([1n, 0n], [_k]);
        return _binaryContraction_1(_replicate_2(_b, _self));
      }, []),
    );
  }, ["self"]),
], [
  ["integerString"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5pbnRlZ2VyU3RyaW5nKHJhZGl4KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _integerString_2(_each, _radix);
      }, ["each"]),
    );
  }, ["self", "radix"]),
], [
  ["isAmicablePair"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGY7CgkJaXNBbWljYWJsZVBhaXIobSwgbikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar12 = _assertIsOfSize_2(_self, 2n);
    let _m = _at_2(__SplVar12, 1n);
    let _n = _at_2(__SplVar12, 2n);
    return _isAmicablePair_2(_m, _n);
  }, ["self"]),
], [
  ["isIntegerArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0FycmF5KHNlbGYuYXJyYXlEZXB0aCwgaXNJbnRlZ2VyVmFsdWVkTnVtYmVyLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isArray_3(_self, _arrayDepth_1(_self), _isIntegerValuedNumber_1);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "IntegerFunctions", [[
  ["figurateNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCSdUcmlhbmd1bGFyJyAtPiB7IDNMLnBvbHlnb25hbE51bWJlciB9LAoJCQkJJ1NxdWFyZScgLT4geyA0TC5wb2x5Z29uYWxOdW1iZXIgfSwKCQkJCSdQZW50YWdvbmFsJyAtPiB7IDVMLnBvbHlnb25hbE51bWJlciB9LAoJCQkJJ0hleGFnb25hbCcgLT4geyA2TC5wb2x5Z29uYWxOdW1iZXIgfSwKCQkJCSdIZXB0YWdvbmFsJyAtPiB7IDdMLnBvbHlnb25hbE51bWJlciB9LAoJCQkJJ09jdGFnb25hbCcgLT4geyA4TC5wb2x5Z29uYWxOdW1iZXIgfSwKCQkJCSdFbm5lYWdvbmFsJyAtPiB7IDlMLnBvbHlnb25hbE51bWJlciB9LAoJCQkJJ0RlY2Fnb25hbCcgLT4gIHsgMTBMLnBvbHlnb25hbE51bWJlciB9LAoJCQkJJ0hlbmRlY2Fnb25hbCcgLT4geyAxMUwucG9seWdvbmFsTnVtYmVyIH0sCgkJCQknRG9kZWNhZ29uYWwnIC0+IHsgMTJMLnBvbHlnb25hbE51bWJlciB9LAoJCQkJJ1RyaWRlY2Fnb25hbCcgLT4geyAxM0wucG9seWdvbmFsTnVtYmVyIH0sCgkJCQknVGV0cmFkZWNhZ29uYWwnIC0+IHsgMTRMLnBvbHlnb25hbE51bWJlciB9LAoJCQkJJ1BlbnRhZGVjYWdvbmFsJyAtPiB7IDE1TC5wb2x5Z29uYWxOdW1iZXIgfSwKCQkJCSdIZXhhZGVjYWdvbmFsJyAtPiB7IDE2TC5wb2x5Z29uYWxOdW1iZXIgfSwKCQkJCSdDZW50ZXJlZERvZGVjYWhlZHJhbCcgLT4gewoJCQkJCXsgOm4gfAoJCQkJCQkoMkwgKiBuICsgMUwpICogKDVMICogKG4gXiAyTCkgKyAoNUwgKiBuKSArIDFMKQoJCQkJCX0KCQkJCX0sCgkJCQknQ2VudGVyZWRPY3RhaGVkcmFsJyAtPiB7CgkJCQkJeyA6biB8CgkJCQkJCWxldCBhID0gNEwgKiAobiBeIDNMKTsKCQkJCQkJbGV0IGIgPSAtNkwgKiAobiBeIDJMKTsKCQkJCQkJbGV0IGMgPSA4TCAqIG47CgkJCQkJCShhICsgYiArIGMgLSAzTCkgLy8gM0wKCQkJCQl9CgkJCQl9LAoJCQkJJ0RvZGVjYWhlZHJhbCcgLT4gewoJCQkJCXsgOm4gfAoJCQkJCQluICogKDMgKiBuIC0gMUwpICogKDMgKiBuIC0gMkwpIC8vIDJMCgkJCQkJfQoJCQkJfSwKCQkJCSdJY29zYWhlZHJhbCcgLT4gewoJCQkJCXsgOm4gfAoJCQkJCQluICogKDVMICogKG4gXiAyTCkgLSAoNUwgKiBuKSArIDJMKSAvLyAyTAoJCQkJCX0KCQkJCX0sCgkJCQknT2N0YWhlZHJhbCcgLT4gewoJCQkJCXsgOm4gfAoJCQkJCQkoMkwgKiAobiBeIDNMKSArIG4pIC8vIDNMCgkJCQkJfQoJCQkJfSwKCQkJCSdSaG9tYmljRG9kZWNhaGVkcmFsJyAtPiB7CgkJCQkJeyA6biB8CgkJCQkJCShuIF4gNEwpIC0gKChuIC0gMUwpIF4gNCkKCQkJCQl9CgkJCQl9LAoJCQkJJ1RldHJhaGVkcmFsJyAtPiB7CgkJCQkJeyA6biB8CgkJCQkJCW4gKiAobiArIDFMKSAqIChuICsgMkwpIC8vIDYKCQkJCQl9CgkJCQl9LAoJCQkJJ1RydW5jYXRlZE9jdGFoZWRyYWwnIC0+IHsKCQkJCQl7IDpuIHwKCQkJCQkJKDE2TCAqIChuIF4gM0wpKSAtICgzM0wgKiAobiBeIDJMKSkgKyAoMjRMICogbikgLSA2TAoJCQkJCX0KCQkJCX0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_self, [
      _hyphenMinusGreaterThanSign_2(
        "Triangular",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(3n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Square",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(4n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Pentagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(5n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Hexagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(6n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Heptagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(7n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Octagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(8n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Enneagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(9n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Decagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(10n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Hendecagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(11n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Dodecagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(12n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Tridecagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(13n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Tetradecagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(14n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Pentadecagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(15n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Hexadecagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(16n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "CenteredDodecahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _asterisk_2(
              _plusSign_2(_asterisk_2(2n, _n), 1n),
              _plusSign_2(
                _plusSign_2(
                  _asterisk_2(5n, _circumflexAccent_2(_n, 2n)),
                  _asterisk_2(5n, _n),
                ),
                1n,
              ),
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "CenteredOctahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            let _a = _asterisk_2(4n, _circumflexAccent_2(_n, 3n));
            let _b = _asterisk_2(-6n, _circumflexAccent_2(_n, 2n));
            let _c = _asterisk_2(8n, _n);
            return _solidusSolidus_2(
              _hyphenMinus_2(_plusSign_2(_plusSign_2(_a, _b), _c), 3n),
              3n,
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Dodecahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _solidusSolidus_2(
              _asterisk_2(
                _asterisk_2(_n, _hyphenMinus_2(_asterisk_2(3n, _n), 1n)),
                _hyphenMinus_2(_asterisk_2(3n, _n), 2n),
              ),
              2n,
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Icosahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _solidusSolidus_2(
              _asterisk_2(
                _n,
                _plusSign_2(
                  _hyphenMinus_2(
                    _asterisk_2(5n, _circumflexAccent_2(_n, 2n)),
                    _asterisk_2(5n, _n),
                  ),
                  2n,
                ),
              ),
              2n,
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Octahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _solidusSolidus_2(
              _plusSign_2(_asterisk_2(2n, _circumflexAccent_2(_n, 3n)), _n),
              3n,
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "RhombicDodecahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _hyphenMinus_2(
              _circumflexAccent_2(_n, 4n),
              _circumflexAccent_2(_hyphenMinus_2(_n, 1n), 4n),
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Tetrahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _solidusSolidus_2(
              _asterisk_2(
                _asterisk_2(_n, _plusSign_2(_n, 1n)),
                _plusSign_2(_n, 2n),
              ),
              6n,
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "TruncatedOctahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _hyphenMinus_2(
              _plusSign_2(
                _hyphenMinus_2(
                  _asterisk_2(16n, _circumflexAccent_2(_n, 3n)),
                  _asterisk_2(33n, _circumflexAccent_2(_n, 2n)),
                ),
                _asterisk_2(24n, _n),
              ),
              6n,
            );
          }, ["n"]);
        }, []),
      ),
    ]);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "IntegerFunctions", [[
  ["figurateNumber"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJbGV0IGYvMSA9IGsuZmlndXJhdGVOdW1iZXI7CgkJZihzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    let _f_1 = _figurateNumber_1(_k);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_self);
  }, ["self", "k"]),
]]);
_declareMethodList_3(["@Cache"], "IntegerFunctions", [[
  ["akiyamaTanigawaFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2FraXlhbWFUYW5pZ2F3YUZ1bmN0aW9uJykgewoJCQlsZXQgYS8yID0geyA6biA6bSB8CgkJCQkobiA9IDBMKS5pZiB7CgkJCQkJMUwgLyAobSArIDFMKQoJCQkJfSB7CgkJCQkJKG0gKyAxTCkgKiAoYShuIC0gMUwsIG0pIC0gYShuIC0gMUwsIG0gKyAxTCkpCgkJCQl9CgkJCX0ubWVtb2l6ZSh0cnVlKTsKCQkJYS8yCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "akiyamaTanigawaFunction",
      sl.annotateFunction(function () {
        /* Statements */
        let _a_2 = _memoize_2(
          sl.annotateFunction(function (_n, _m) {
            /* Statements */
            return _if_3(
              _equalsSign_2(_n, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _solidus_2(1n, _plusSign_2(_m, 1n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  _plusSign_2(_m, 1n),
                  _hyphenMinus_2(
                    _a_2(_hyphenMinus_2(_n, 1n), _m),
                    _a_2(_hyphenMinus_2(_n, 1n), _plusSign_2(_m, 1n)),
                  ),
                );
              }, []),
            );
          }, ["n", "m"]),
          true,
        );
        sl.splArityCheck(_a_2, 2, "Initializer: _a_2");
        return _a_2;
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "IntegerFunctions", [[
  ["akiyamaTanigawaNumber"],
  ["n", "m"],
  "eyA6biBJbnRlZ2VyIDptIEludGVnZXIgfAoJCWxldCBmLzIgPSBzeXN0ZW0uYWtpeWFtYVRhbmlnYXdhRnVuY3Rpb247CgkJZihuLCBtKQoJfQ==",
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    _n = _Integer_1(_n);
    _m = _Integer_1(_m);
    let _f_2 = _akiyamaTanigawaFunction_1(_system);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _f_2(_n, _m);
  }, ["n", "m"]),
]]);
