_declareMethodList_3(["Integer", "@SmallInteger"], "IntegerSequence", [[
  ["decimalSelvageNumber"],
  ["k", "d"],
  "eyA6ayA6ZCB8CgkJay5jYXNlT2YoCgkJCVsKCQkJCTFMIC0+IHsgWzFMIDJMIDNMXSB9LAoJCQkJMkwgLT4geyBbMkwgNEwgN0xdIH0sCgkJCQkzTCAtPiB7IFsyTCA1TCA3TF0gfSwKCQkJCTRMIC0+IHsgWzNMIDdMIDFMXSB9LAoJCQkJNUwgLT4geyBbNEwgOUwgNExdIH0sCgkJCQk2TCAtPiB7IFs1TCAwTCA1TF0gfQoJCQldCgkJKS5kZWNpbWFsU2VsdmFnZU51bWJlcihkKQoJfQ==",
  sl.annotateFunction(function (_k, _d) {
    /* Statements */
    return _decimalSelvageNumber_2(
      _caseOf_2(_k, [
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return [1n, 2n, 3n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return [2n, 4n, 7n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            return [2n, 5n, 7n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          4n,
          sl.annotateFunction(function () {
            /* Statements */
            return [3n, 7n, 1n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          5n,
          sl.annotateFunction(function () {
            /* Statements */
            return [4n, 9n, 4n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          6n,
          sl.annotateFunction(function () {
            /* Statements */
            return [5n, 0n, 5n];
          }, []),
        ),
      ]),
      _d,
    );
  }, ["k", "d"]),
], [
  ["mahonianNumber"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJWzFMIC4uIG5dLnBlcm11dGF0aW9ucy5jb3VudCB7IDpwIHwKCQkJcC5tYWpvckluZGV4ID0gawoJCX0KCX0=",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _count_2(
      _permutations_1(_listRange_2(1n, _n)),
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _equalsSign_2(_majorIndex_1(_p), _k);
      }, ["p"]),
    );
  }, ["n", "k"]),
], [
  ["mahonianNumbers"],
  ["r"],
  "eyA6ciB8CgkJMUwudG9Db2xsZWN0KHIpIHsgOm4gfAoJCQlsZXQgbSA9IChuIC0gMUwpLnRyaWFuZ3VsYXJOdW1iZXI7CgkJCTBMLnRvQ29sbGVjdChtKSB7IDprIHwKCQkJCW1haG9uaWFuTnVtYmVyKG4sIGspCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_r) {
    /* Statements */
    return _toCollect_3(
      1n,
      _r,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _m = _triangularNumber_1(_hyphenMinus_2(_n, 1n));
        return _toCollect_3(
          0n,
          _m,
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _mahonianNumber_2(_n, _k);
          }, ["k"]),
        );
      }, ["n"]),
    );
  }, ["r"]),
], [
  ["noergaardInfinityNumber"],
  ["n"],
  "eyA6biB8CgkJbGV0IHcgPSBuLmludGVnZXJEaWdpdHMoMkwpOwoJCWxldCBhID0gMUw7CgkJbGV0IGIgPSAwTDsKCQkxTC50b0RvKHcuc2l6ZSkgeyA6aSB8CgkJCSh3W2ldID0gMEwpLmlmIHsKCQkJCWIgOj0gYiAqIC0xTAoJCQl9IHsKCQkJCWIgOj0gYiArIDFMCgkJCX0KCQl9OwoJCWIuY2xlYXJaZXJvU2lnbkJpdAoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _w = _integerDigits_2(_n, 2n);
    let _a = 1n;
    let _b = 0n;
    _toDo_3(
      1n,
      _size_1(_w),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_at_2(_w, _i), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _b = _asterisk_2(_b, -1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _b = _plusSign_2(_b, 1n);
          }, []),
        );
      }, ["i"]),
    );
    return _clearZeroSignBit_1(_b);
  }, ["n"]),
], [
  ["tchoukaillonNumbers"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwudG9Db2xsZWN0KHNlbGYgLSAxTCkgeyA6biB8CgkJCWxldCB4ID0gMUw7CgkJCXgudG9EbyhuKSB7IDpwIHwKCQkJCWxldCBhID0gbiArIDJMIC0gcDsKCQkJCWxldCBiID0gbiArIDFMIC0gcDsKCQkJCWxldCBjID0gKGEgKiB4IC8gYikuY2VpbGluZzsKCQkJCXggOj0gYwoJCQl9OwoJCQl4IC0gMUwKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _x = 1n;
        _toDo_3(
          _x,
          _n,
          sl.annotateFunction(function (_p) {
            /* Statements */
            let _a = _hyphenMinus_2(_plusSign_2(_n, 2n), _p);
            let _b = _hyphenMinus_2(_plusSign_2(_n, 1n), _p);
            let _c = _ceiling_1(_solidus_2(_asterisk_2(_a, _x), _b));
            return _x = _c;
          }, ["p"]),
        );
        return _hyphenMinus_2(_x, 1n);
      }, ["n"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "IntegerSequence", [[
  ["kimberlingFractalSequence"],
  ["r", "k"],
  "eyA6ciA6ayB8CgkJMUwudG9Db2xsZWN0KGspIHsgOm4gfAoJCQlsZXQgeCA9IChSYW5nZSgxTCwgbikgKiByKS5mcmFjdGlvbmFsUGFydDsKCQkJbGV0IHkgPSB4LnNvcnQ7CgkJCXkuY29sbGVjdCB7IDp6IHwKCQkJCXguaW5kZXhPZih6KQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_r, _k) {
    /* Statements */
    return _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _x = _fractionalPart_1(_asterisk_2(_Range_2(1n, _n), _r));
        let _y = _sort_1(_x);
        return _collect_2(
          _y,
          sl.annotateFunction(function (_z) {
            /* Statements */
            return _indexOf_2(_x, _z);
          }, ["z"]),
        );
      }, ["n"]),
    );
  }, ["r", "k"]),
]]);
_declareMethodList_3(["Float", "Integer"], "IntegerSequence", [[
  ["harmonicNumber"],
  ["n", "r"],
  "eyA6biA6ciB8CgkJbGV0IG9uZSA9IG4ub25lOwoJCW9uZS50byhuKS5zdW0geyA6aSB8CgkJCW9uZSAvIChpIF4gcikKCQl9Cgl9",
  sl.annotateFunction(function (_n, _r) {
    /* Statements */
    let _one = _one_1(_n);
    return _sum_2(
      _to_2(_one, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _solidus_2(_one, _circumflexAccent_2(_i, _r));
      }, ["i"]),
    );
  }, ["n", "r"]),
], [
  ["harmonicNumber"],
  ["n"],
  "eyA6biB8CgkJbi5oYXJtb25pY051bWJlcigxTCkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _harmonicNumber_2(_n, 1n);
  }, ["n"]),
], [
  ["kroneckerSequence"],
  ["alpha", "n"],
  "eyA6YWxwaGEgOm4gfAoJCSgwTC50byhuIC0gMUwpICogYWxwaGEpICUgMUwKCX0=",
  sl.annotateFunction(function (_alpha, _n) {
    /* Statements */
    return _percentSign_2(
      _asterisk_2(_to_2(0n, _hyphenMinus_2(_n, 1n)), _alpha),
      1n,
    );
  }, ["alpha", "n"]),
], [
  ["kroneckerSequence"],
  ["alpha", "n", "k0"],
  "eyA6YWxwaGEgOm4gOmswIHwKCQlsZXQgcyA9IExpc3QobiwgbmlsKTsKCQlzWzFMXSA6PSBrMDsKCQkyTC50b0RvKG4pIHsgOmkgfAoJCQlzW2ldIDo9IChzW2kgLSAxTF0gKyBhbHBoYSkgJSAxTAoJCX07CgkJcwoJfQ==",
  sl.annotateFunction(function (_alpha, _n, _k0) {
    /* Statements */
    let _s = _List_2(_n, null);
    _putInPlace_3(_s, 1n, _k0);
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _s,
          _i,
          _percentSign_2(
            _plusSign_2(_at_2(_s, _hyphenMinus_2(_i, 1n)), _alpha),
            1n,
          ),
        );
      }, ["i"]),
    );
    return _s;
  }, ["alpha", "n", "k0"]),
]]);
_declareMethodList_3(["Float", "Fraction", "Integer"], "IntegerSequence", [[
  ["cantorStaircase"],
  ["x", "n"],
  "eyA6eCA6biB8CgkJbGV0IGYgPSB7IDp4IDpuIHwKCQkJKG4gPSAwTCkuaWYgewoJCQkJeAoJCQl9IHsKCQkJCWxldCB5ID0gM0wgKiB4OwoJCQkJKHkgPCAxTCkuaWYgewoJCQkJCWYoeSwgbiAtIDFMKSAvIDJMCgkJCQl9IHsKCQkJCQkoeSA8IDIpLmlmIHsKCQkJCQkJMS8yCgkJCQkJfSB7CgkJCQkJCTEvMiArIChmKHkgLSAyTCwgbiAtIDFMKSAvIDJMKQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJZih4LCBuKQoJfQ==",
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _f_2 = sl.annotateFunction(function (_x, _n) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_n, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _x;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _y = _asterisk_2(3n, _x);
          return _if_3(
            _lessThanSign_2(_y, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidus_2(_f_2(_y, _hyphenMinus_2(_n, 1n)), 2n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _lessThanSign_2(_y, 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _Fraction_2(1n, 2n);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusSign_2(
                    _Fraction_2(1n, 2n),
                    _solidus_2(
                      _f_2(_hyphenMinus_2(_y, 2n), _hyphenMinus_2(_n, 1n)),
                      2n,
                    ),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["x", "n"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _f_2(_x, _n);
  }, ["x", "n"]),
], [
  ["cantorStaircase"],
  ["x"],
  "eyA6eCB8CgkJeC5jYW50b3JTdGFpcmNhc2UoMTJMKQoJfQ==",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _cantorStaircase_2(_x, 12n);
  }, ["x"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "IntegerSequence", [[
  ["aliquotSequence"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGEgPSBuOwoJCWxldCBiID0gYS5hbGlxdW90U3VtOwoJCWxldCByID0gW2FdOwoJCWxldCBpID0gMUw7CgkJewoJCQlpIDwgayAmIHsKCQkJCWIgIT0gbiAmIHsKCQkJCQlyLmluY2x1ZGVzKGIpLm5vdCAmIHsKCQkJCQkJYSA+IDFMCgkJCQkJfQoJCQkJfQoJCQl9CgkJfS53aGlsZVRydWUgewoJCQlyLmFkZCEoYik7CgkJCWkgOj0gaSArIDFMOwoJCQlhIDo9IGI7CgkJCShhID4gMEwpLmlmVHJ1ZSB7CgkJCQliIDo9IGEuYWxpcXVvdFN1bQoJCQl9CgkJfTsKCQlyCgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _a = _n;
    let _b = _aliquotSum_1(_a);
    let _r = [_a];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_i, _k),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _exclamationMarkEqualsSign_2(_b, _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _not_1(_includes_2(_r, _b)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _greaterThanSign_2(_a, 1n);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_r, _b);
        _i = _plusSign_2(_i, 1n);
        _a = _b;
        return _ifTrue_2(
          _greaterThanSign_2(_a, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _b = _aliquotSum_1(_a);
          }, []),
        );
      }, []),
    );
    return _r;
  }, ["n", "k"]),
], [
  ["aliquotSequence"],
  ["n"],
  "eyA6biB8CgkJYWxpcXVvdFNlcXVlbmNlKG4sIDIxTCkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _aliquotSequence_2(_n, 21n);
  }, ["n"]),
], [
  ["arshonsSequence"],
  ["n", "i"],
  "eyA6biA6aSBJbnRlZ2VyVmVjdG9yIHwKCQlsZXQgb2RkUnVsZXMgPSBbCgkJCVsxTCwgWzFMLCAyTCwgM0xdXSwKCQkJWzJMLCBbMkwsIDNMLCAxTF1dLAoJCQlbM0wsIFszTCwgMUwsIDJMXV0KCQldLk1hcDsKCQlsZXQgZXZlblJ1bGVzID0gb2RkUnVsZXMuY29sbGVjdChyZXZlcnNlLzEpOwoJCXsgOncgfAoJCQlsZXQgayA9IHcuc2l6ZTsKCQkJMUwudG9Db2xsZWN0KGspIHsgOm4gfAoJCQkJbGV0IGUgPSB3W25dOwoJCQkJbi5pc09kZC5pZiB7CgkJCQkJb2RkUnVsZXMuYXQoZSkKCQkJCX0gewoJCQkJCWV2ZW5SdWxlcy5hdChlKQoJCQkJfQoJCQl9LmNhdGVuYXRlCgkJfS5pdGVyYXRlKGksIG4gLSAxTCkKCX0=",
  sl.annotateFunction(function (_n, _i) {
    /* Statements */
    _i = _IntegerVector_1(_i);
    let _oddRules = _Map_1([[1n, [1n, 2n, 3n]], [2n, [2n, 3n, 1n]], [3n, [
      3n,
      1n,
      2n,
    ]]]);
    let _evenRules = _collect_2(_oddRules, _reverse_1);
    return _iterate_3(
      sl.annotateFunction(function (_w) {
        /* Statements */
        let _k = _size_1(_w);
        return _catenate_1(
          _toCollect_3(
            1n,
            _k,
            sl.annotateFunction(function (_n) {
              /* Statements */
              let _e = _at_2(_w, _n);
              return _if_3(
                _isOdd_1(_n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _at_2(_oddRules, _e);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _at_2(_evenRules, _e);
                }, []),
              );
            }, ["n"]),
          ),
        );
      }, ["w"]),
      _i,
      _hyphenMinus_2(_n, 1n),
    );
  }, ["n", "i"]),
], [
  ["arshonsSequence"],
  ["n"],
  "eyA6biB8CgkJbi5hcnNob25zU2VxdWVuY2UoWzFMXSkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _arshonsSequence_2(_n, [1n]);
  }, ["n"]),
], [
  ["baumSweetSequence"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEvMSA9IHsgOmkgfAoJCQkoaSA8IDJMKS5pZiB7CgkJCQkxTAoJCQl9IHsKCQkJCWxldCBrID0gaTsKCQkJCXsKCQkJCQkoayAlIDRMKSA9IDBMCgkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJayA6PSBrIC8vIDRMCgkJCQl9OwoJCQkJay5pc09kZC5pZiB7CgkJCQkJYSgoayAtIDFMKSAvLyAyTCkKCQkJCX0gewoJCQkJCTBMCgkJCQl9CgkJCX0KCQl9Lm1lbW9pemUodHJ1ZSk7CgkJMEwudG9Db2xsZWN0KG4gLSAxTCwgYS8xKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a_1 = _memoize_2(
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_i, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _k = _i;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_percentSign_2(_k, 4n), 0n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _k = _solidusSolidus_2(_k, 4n);
              }, []),
            );
            return _if_3(
              _isOdd_1(_k),
              sl.annotateFunction(function () {
                /* Statements */
                return _a_1(_solidusSolidus_2(_hyphenMinus_2(_k, 1n), 2n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
            );
          }, []),
        );
      }, ["i"]),
      true,
    );
    sl.splArityCheck(_a_1, 1, "Initializer: _a_1");
    return _toCollect_3(0n, _hyphenMinus_2(_n, 1n), _a_1);
  }, ["n"]),
], [
  ["beattySequence"],
  ["n", "theta"],
  "eyA6biA6dGhldGEgfAoJCSgxTC50byhuKSAqIHRoZXRhKS5mbG9vcgoJfQ==",
  sl.annotateFunction(function (_n, _theta) {
    /* Statements */
    return _floor_1(_asterisk_2(_to_2(1n, _n), _theta));
  }, ["n", "theta"]),
], [
  ["bernoulliNumber"],
  ["k"],
  "eyA6ayB8CgkJKGsgKyAxTCkuYmVybm91bGxpU2VxdWVuY2UubGFzdAoJfQ==",
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _last_1(_bernoulliSequence_1(_plusSign_2(_k, 1n)));
  }, ["k"]),
], [
  ["bernoulliSequence"],
  ["k"],
  "eyA6ayB8CgkJbGV0IGEgPSBMaXN0KGssIG5pbCk7CgkJbGV0IGIgPSBMaXN0KGssIG5pbCk7CgkJMEwudG9EbyhrIC0gMUwpIHsgOm4gfAoJCQlhW24gKyAxTF0gOj0gRnJhY3Rpb24oMUwsIG4gKyAxTCk7CgkJCW4udG9CeURvKDFMLCAtMUwpIHsgOmogfAoJCQkJYVtqXSA6PSBqICogKGFbal0gLSBhW2ogKyAxTF0pCgkJCX07CgkJCWJbbiArIDFMXSA6PSBhWzFMXQoJCX07CgkJKGsgPiAxTCkuaWZUcnVlIHsKCQkJYlsyTF0gOj0gLTEvMgoJCX07CgkJYgoJfQ==",
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _a = _List_2(_k, null);
    let _b = _List_2(_k, null);
    _toDo_3(
      0n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        _putInPlace_3(
          _a,
          _plusSign_2(_n, 1n),
          _Fraction_2(1n, _plusSign_2(_n, 1n)),
        );
        _toByDo_4(
          _n,
          1n,
          -1n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _putInPlace_3(
              _a,
              _j,
              _asterisk_2(
                _j,
                _hyphenMinus_2(_at_2(_a, _j), _at_2(_a, _plusSign_2(_j, 1n))),
              ),
            );
          }, ["j"]),
        );
        return _putInPlace_3(_b, _plusSign_2(_n, 1n), _at_2(_a, 1n));
      }, ["n"]),
    );
    _ifTrue_2(
      _greaterThanSign_2(_k, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_b, 2n, _Fraction_2(-1n, 2n));
      }, []),
    );
    return _b;
  }, ["k"]),
], [
  ["butcherTreeCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBNYXAgeyA6biB8CgkJCShuIDwgMkwpLmlmIHsKCQkJCW4KCQkJfSB7CgkJCQlSYW5nZSgxTCwgbiAtIDFMKS5zdW0geyA6bSB8CgkJCQkJUmFuZ2UoMUwsIChuIC0gMUwpIC8gbSkuc3VtIHsgOmsgfAoJCQkJCQltICogYVttXSAqIGFbbiAtIChrICogbSldCgkJCQkJfQoJCQkJfSAvLyAobiAtIDFMKQoJCQl9CgkJfTsKCQlhWzFMIC4uIHNlbGZdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_n, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidusSolidus_2(
            _sum_2(
              _Range_2(1n, _hyphenMinus_2(_n, 1n)),
              sl.annotateFunction(function (_m) {
                /* Statements */
                return _sum_2(
                  _Range_2(1n, _solidus_2(_hyphenMinus_2(_n, 1n), _m)),
                  sl.annotateFunction(function (_k) {
                    /* Statements */
                    return _asterisk_2(
                      _asterisk_2(_m, _at_2(_a, _m)),
                      _at_2(_a, _hyphenMinus_2(_n, _asterisk_2(_k, _m))),
                    );
                  }, ["k"]),
                );
              }, ["m"]),
            ),
            _hyphenMinus_2(_n, 1n),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _self));
  }, ["self"]),
], [
  ["calkinWilfSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZiwgbmlsKTsKCQlhbnN3ZXJbMV0gOj0gMS8xOwoJCTJMLnRvRG8oc2VsZikgeyA6aSB8CgkJCWxldCBwID0gYW5zd2VyW2kgLSAxTF07CgkJCWxldCB0ID0gcC5mbG9vciAqIDJMIC0gcCArIDFMOwoJCQlhbnN3ZXJbaV0gOj0gMUwgLyB0CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_self, null);
    _putInPlace_3(_answer, 1n, _Fraction_2(1n, 1n));
    _toDo_3(
      2n,
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _p = _at_2(_answer, _hyphenMinus_2(_i, 1n));
        let _t = _plusSign_2(
          _hyphenMinus_2(_asterisk_2(_floor_1(_p), 2n), _p),
          1n,
        );
        return _putInPlace_3(_answer, _i, _solidus_2(1n, _t));
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["cantorNumbers"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBuID0gMEw7CgkJewoJCQlhbnN3ZXIuc2l6ZSA8IHNlbGYKCQl9LndoaWxlVHJ1ZSB7CgkJCShuLmRpZ2l0Q291bnQoM0wsIDFMKSA9IDBMKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEobikKCQkJfTsKCQkJbiA6PSBuICsgMUwKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _n = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_digitCount_3(_n, 3n, 1n), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _n);
          }, []),
        );
        return _n = _plusSign_2(_n, 1n);
      }, []),
    );
    return _answer;
  }, ["self"]),
], [
  ["champernowneSequence"],
  ["b", "n"],
  "eyA6YiA6biB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBpID0gMDsKCQl7IGFuc3dlci5zaXplIDwgbiB9LndoaWxlVHJ1ZSB7CgkJCWFuc3dlci5hZGRBbGwhKGkuaW50ZWdlckRpZ2l0cyhiKSk7CgkJCWkgOj0gaSArIDFMCgkJfTsKCQlhbnN3ZXIudGFrZShuKQoJfQ==",
  sl.annotateFunction(function (_b, _n) {
    /* Statements */
    let _answer = [];
    let _i = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addAllInPlace_2(_answer, _integerDigits_2(_i, _b));
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _take_2(_answer, _n);
  }, ["b", "n"]),
], [
  ["collatzFunction"],
  ["n"],
  "eyA6biB8CgkJbi5pc0V2ZW4uaWYgewoJCQluIC8vIDJMCgkJfSB7CgkJCShuICogM0wgKyAxTCkgLy8gMkwKCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_n, 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_plusSign_2(_asterisk_2(_n, 3n), 1n), 2n);
      }, []),
    );
  }, ["n"]),
], [
  ["collatzMap"],
  ["n"],
  "eyA6biB8CgkJbi5pc0V2ZW4uaWYgewoJCQluIC8vIDJMCgkJfSB7CgkJCW4gKiAzTCArIDFMCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_n, 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_asterisk_2(_n, 3n), 1n);
      }, []),
    );
  }, ["n"]),
], [
  ["collatzSequence"],
  ["z", "p"],
  "eyA6eiA6cCB8CgkJbGV0IHEgPSAocCAtIDFMKS5wcmltZXNVcFRvOwoJCWxldCBhID0gW3pdOwoJCWxldCBlID0gbmlsOwoJCXsgOmJyZWFrLzAgfAoJCQlsZXQgeCA9IHogKiBwICsgMUw7CgkJCWxldCB5ID0geC5kaXZpZGVPdXRBbGwocSk7CgkJCXkuZG8geyA6aSB8CgkJCQlhLmluY2x1ZGVzKGkpLmlmIHsKCQkJCQllIDo9IGk7CgkJCQkJYnJlYWsoKQoJCQkJfSB7CgkJCQkJYS5hZGQhKGkpCgkJCQl9CgkJCX07CgkJCXogOj0geS5sYXN0CgkJfS5yZXBlYXRGb3JldmVyV2l0aEJyZWFrOwoJCVthLCBlXQoJfQ==",
  sl.annotateFunction(function (_z, _p) {
    /* Statements */
    let _q = _primesUpTo_1(_hyphenMinus_2(_p, 1n));
    let _a = [_z];
    let _e = null;
    _repeatForeverWithBreak_1(sl.annotateFunction(function (_break_0) {
      sl.splArityCheck(
        _break_0,
        0,
        "Function definition: _break_0",
      ); /* Statements */
      let _x = _plusSign_2(_asterisk_2(_z, _p), 1n);
      let _y = _divideOutAll_2(_x, _q);
      _do_2(
        _y,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _if_3(
            _includes_2(_a, _i),
            sl.annotateFunction(function () {
              /* Statements */
              _e = _i;
              return _break_0();
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _addInPlace_2(_a, _i);
            }, []),
          );
        }, ["i"]),
      );
      return _z = _last_1(_y);
    }, ["break/0"]));
    return [_a, _e];
  }, ["z", "p"]),
], [
  ["collatzSequence"],
  ["z", "p", "k"],
  "eyA6eiA6cCA6ayB8CgkJay5jYXNlT2YoCgkJCVsKCQkJCSdEaXJlY3QnIC0+IHsKCQkJCQlsZXQgcSA9IHAucHJldmlvdXNQcmltZTsKCQkJCQl7IDpuIHwKCQkJCQkJKHAgKiBuICsgMUwpCgkJCQkJCS5wcmltZUZhY3RvcnMKCQkJCQkJLnNlbGVjdCB7IDp4IHwKCQkJCQkJCXggPiBxCgkJCQkJCX0ucHJvZHVjdAoJCQkJCX0ubmVzdExpc3REaXN0aW5jdCh6KQoJCQkJfSwKCQkJCSdJbmRpcmVjdCcgLT4gewoJCQkJCWNvbGxhdHpTZXF1ZW5jZSh6LCBwKQoJCQkJfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_z, _p, _k) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "Direct",
        sl.annotateFunction(function () {
          /* Statements */
          let _q = _previousPrime_1(_p);
          return _nestListDistinct_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _product_1(
                _select_2(
                  _primeFactors_1(_plusSign_2(_asterisk_2(_p, _n), 1n)),
                  sl.annotateFunction(function (_x) {
                    /* Statements */
                    return _greaterThanSign_2(_x, _q);
                  }, ["x"]),
                ),
              );
            }, ["n"]),
            _z,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Indirect",
        sl.annotateFunction(function () {
          /* Statements */
          return _collatzSequence_2(_z, _p);
        }, []),
      ),
    ]);
  }, ["z", "p", "k"]),
], [
  ["collatzSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6biB8CgkJCW4uaXNPZGQuaWYgewoJCQkJM0wgKiBuICsgMUwKCQkJfSB7CgkJCQluIC8vIDJMCgkJCX0KCQl9Lm5lc3RXaGlsZUxpc3Qoc2VsZikgeyA6biB8CgkJCW4gPiAxTAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nestWhileList_3(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _isOdd_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_asterisk_2(3n, _n), 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidusSolidus_2(_n, 2n);
          }, []),
        );
      }, ["n"]),
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _greaterThanSign_2(_n, 1n);
      }, ["n"]),
    );
  }, ["self"]),
], [
  ["collatzTerrasSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJY29sbGF0ekZ1bmN0aW9uLzEKCQkubmVzdFdoaWxlTGlzdChzZWxmKSB7IDp4IHwKCQkJeCA+IDFMCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nestWhileList_3(
      _collatzFunction_1,
      _self,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _greaterThanSign_2(_x, 1n);
      }, ["x"]),
    );
  }, ["self"]),
], [
  ["collatzTerrasTree"],
  ["depth", "x"],
  "eyA6ZGVwdGggOnggfAoJCWRlcHRoLnVuZm9sZFRyZWUoeCkgeyA6eSB8CgkJCSh5ICUgM0wgPSAyTCkuaWYgewoJCQkJWygyTCAqIHkgLSAxTCkgLy8gM0wsIDJMICogeV0KCQkJfSB7CgkJCQlbMkwgKiB5XQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_depth, _x) {
    /* Statements */
    return _unfoldTree_3(
      _depth,
      _x,
      sl.annotateFunction(function (_y) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_percentSign_2(_y, 3n), 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return [
              _solidusSolidus_2(_hyphenMinus_2(_asterisk_2(2n, _y), 1n), 3n),
              _asterisk_2(2n, _y),
            ];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [_asterisk_2(2n, _y)];
          }, []),
        );
      }, ["y"]),
    );
  }, ["depth", "x"]),
], [
  ["connellSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwudG9Db2xsZWN0KHNlbGYgLSAxTCkgeyA6biB8CgkJCTJMICogMUwudG8obiArIDFMKSArIChuIF4gMkwpIC0gMUwKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _hyphenMinus_2(
          _plusSign_2(
            _asterisk_2(2n, _to_2(1n, _plusSign_2(_n, 1n))),
            _circumflexAccent_2(_n, 2n),
          ),
          1n,
        );
      }, ["n"]),
    );
  }, ["self"]),
], [
  ["conwayASequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBNYXAgeyA6biB8CgkJCShuIDw9IDIpLmlmIHsKCQkJCTEKCQkJfSB7CgkJCQlhW2FbbiAtIDFdXSArIGFbbiAtIGFbbiAtIDFdXQoJCQl9CgkJfTsKCQlhWzEgLi4gc2VsZl0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_n, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _at_2(_a, _at_2(_a, _hyphenMinus_2(_n, 1n))),
            _at_2(_a, _hyphenMinus_2(_n, _at_2(_a, _hyphenMinus_2(_n, 1n)))),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _self));
  }, ["self"]),
], [
  ["doudnaSequence"],
  ["n"],
  "eyA6biB8CgkJMC50b0NvbGxlY3QobiAtIDEsIGRvdWRuYVNlcXVlbmNlRnVuY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _toCollect_3(0n, _hyphenMinus_2(_n, 1n), _doudnaSequenceFunction_1);
  }, ["n"]),
], [
  ["doudnaSequenceFunction"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSBuLmludGVnZXJEaWdpdHMoMik7CgkJbGV0IGIgPSBhLnJldmVyc2U7CgkJbGV0IGMgPSBiLmluZGljZXNPZigxKTsKCQlsZXQgZCA9IDEudG8obi5kaWdpdENvdW50KDIsIDEpKTsKCQlsZXQgZSA9IGMgLSBkICsgMTsKCQllLnByaW1lLnByb2R1Y3QKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _integerDigits_2(_n, 2n);
    let _b = _reverse_1(_a);
    let _c = _indicesOf_2(_b, 1n);
    let _d = _to_2(1n, _digitCount_3(_n, 2n, 1n));
    let _e = _plusSign_2(_hyphenMinus_2(_c, _d), 1n);
    return _product_1(_prime_1(_e));
  }, ["n"]),
], [
  ["ehrenfeuchtMycielskiSequence"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSBzeXN0ZW0ub2Vpc0JGaWxlRGF0YS5hdCgnQTAzODIxOScpOwoJCWxldCBrID0gYS5zaXplOwoJCShuIDwgaykuaWYgewoJCQlhLmZpcnN0KG4pLkwKCQl9IHsKCQkJbi5lcnJvcignZWhyZW5mZXVjaHRNeWNpZWxza2lTZXF1ZW5jZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _at_2(_oeisBFileData_1(_system), "A038219");
    let _k = _size_1(_a);
    return _if_3(
      _lessThanSign_2(_n, _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _L_1(_first_2(_a, _n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "ehrenfeuchtMycielskiSequence");
      }, []),
    );
  }, ["n"]),
], [
  ["ekgSequence"],
  ["n", "i"],
  "eyA6biA6aSB8CgkJaS5sZWFzdEV4Y2x1ZGVkU2VxdWVuY2UobikgeyA6YSA6biA6bSB8CgkJCW0uZ2NkKGFbbiAtIDFMXSkgIT0gMUwKCQl9Cgl9",
  sl.annotateFunction(function (_n, _i) {
    /* Statements */
    return _leastExcludedSequence_3(
      _i,
      _n,
      sl.annotateFunction(function (_a, _n, _m) {
        /* Statements */
        return _exclamationMarkEqualsSign_2(
          _gcd_2(_m, _at_2(_a, _hyphenMinus_2(_n, 1n))),
          1n,
        );
      }, ["a", "n", "m"]),
    );
  }, ["n", "i"]),
], [
  ["ekgSequence"],
  ["n"],
  "eyA6biB8CgkJbGV0IGwgPSBbMUwgMkxdOwoJCWxldCBpID0gMkw7CgkJewoJCQlpIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IGsgPSAzTDsKCQkJewoJCQkJZ2NkKGxbaV0sIGspID0gMUwgfCB7CgkJCQkJbC5pbmNsdWRlcyhrKQoJCQkJfQoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlrIDo9IGsgKyAxTAoJCQl9OwoJCQlsLmFkZCEoayk7CgkJCWkgOj0gaSArIDFMCgkJfTsKCQlsCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _l = [1n, 2n];
    let _i = 2n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = 3n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _equalsSign_2(_gcd_2(_at_2(_l, _i), _k), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _includes_2(_l, _k);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _k = _plusSign_2(_k, 1n);
          }, []),
        );
        _addInPlace_2(_l, _k);
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _l;
  }, ["n"]),
], [
  ["entringerNumber"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKG4gKyAxKS5lbnRyaW5nZXJUcmlhbmdsZS5sYXN0LmF0KGsgKyAxKQoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _at_2(
      _last_1(_entringerTriangle_1(_plusSign_2(_n, 1n))),
      _plusSign_2(_k, 1n),
    );
  }, ["n", "k"]),
], [
  ["entringerTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYvMiA9IHsgOm4gOmsgfAoJCQlrLmlzWmVyby5pZiB7CgkJCQluLmlzWmVyby5ib29sZQoJCQl9IHsKCQkJCWYobiwgayAtIDFMKSArIGYobiAtIDFMLCBuIC0gaykKCQkJfQoJCX0ubWVtb2l6ZSh0cnVlKTsKCQkwTC50byhzZWxmIC0gMUwpLnRyaWFuZ3VsYXJBcnJheShmLzIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_2 = _memoize_2(
      sl.annotateFunction(function (_n, _k) {
        /* Statements */
        return _if_3(
          _isZero_1(_k),
          sl.annotateFunction(function () {
            /* Statements */
            return _boole_1(_isZero_1(_n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _f_2(_n, _hyphenMinus_2(_k, 1n)),
              _f_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_n, _k)),
            );
          }, []),
        );
      }, ["n", "k"]),
      true,
    );
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _triangularArray_2(_to_2(0n, _hyphenMinus_2(_self, 1n)), _f_2);
  }, ["self"]),
], [
  ["erdosSelfridgeFunction"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuICsgMkw7CgkJewoJCQlsZXQgeiA9IGZhY3RvckludGVnZXIoYmlub21pYWwobSwgbikpOwoJCQl6WzFdWzFdIDw9IG4KCQl9LndoaWxlVHJ1ZSB7CgkJCW0gOj0gbSArIDFMCgkJfTsKCQltCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _plusSign_2(_n, 2n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _z = _factorInteger_1(_binomial_2(_m, _n));
        return _lessThanSignEqualsSign_2(_at_2(_at_2(_z, 1n), 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _m = _plusSign_2(_m, 1n);
      }, []),
    );
    return _m;
  }, ["n"]),
], [
  ["eulerUpDownNumber"],
  ["n"],
  "eyA6biB8CgkJbi5pc0V2ZW4uaWYgewoJCQluLmV1bGVyTnVtYmVyLmFicwoJCX0gewoJCQlsZXQgYSA9IG4gKyAxOwoJCQlsZXQgYiA9IDIgXiBhOwoJCQlsZXQgYyA9IGEuYmVybm91bGxpTnVtYmVyOwoJCQlsZXQgZCA9IGIgKiAoYiAtIDEpICogYzsKCQkJKGQgLy8gYSkuYWJzCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _abs_1(_eulerNumber_1(_n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _plusSign_2(_n, 1n);
        let _b = _circumflexAccent_2(2n, _a);
        let _c = _bernoulliNumber_1(_a);
        let _d = _asterisk_2(_asterisk_2(_b, _hyphenMinus_2(_b, 1n)), _c);
        return _abs_1(_solidusSolidus_2(_d, _a));
      }, []),
    );
  }, ["n"]),
], [
  ["fareySequence"],
  ["n"],
  "eyA6biB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCW4uZmFyZXlTZXF1ZW5jZURvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _fareySequenceDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
], [
  ["fareySequenceDo"],
  ["n", "visit/1"],
  "eyA6biA6dmlzaXQvMSB8CgkJbGV0IFthLCBiLCBjLCBkXSA9IFswLCAxLCAxLCBuXTsKCQl2aXNpdChGcmFjdGlvbihhLCBiKSk7CgkJewoJCQljIDw9IG4KCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBrID0gKG4gKyBiKSAvLyBkOwoJCQlbYSwgYiwgYywgZF0gOj0gW2MsIGQsIGsgKiBjIC0gYSwgayAqIGQgLSBiXTsKCQkJdmlzaXQoRnJhY3Rpb24oYSwgYikpCgkJfQoJfQ==",
  sl.annotateFunction(function (_n, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Function definition: _n, _visit_1",
    ); /* Statements */
    let __SplVar1 = _assertIsOfSize_2([0n, 1n, 1n, _n], 4n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    let _d = _at_2(__SplVar1, 4n);
    _visit_1(_Fraction_2(_a, _b));
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_c, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _solidusSolidus_2(_plusSign_2(_n, _b), _d);
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar2 = [
            _c,
            _d,
            _hyphenMinus_2(_asterisk_2(_k, _c), _a),
            _hyphenMinus_2(_asterisk_2(_k, _d), _b),
          ];
          _a = _at_2(__SplVar2, 1n);
          _b = _at_2(__SplVar2, 2n);
          _c = _at_2(__SplVar2, 3n);
          return _d = _at_2(__SplVar2, 4n);
        }, []));
        return _visit_1(_Fraction_2(_a, _b));
      }, []),
    );
  }, ["n", "visit/1"]),
], [
  ["finesSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwudG9Db2xsZWN0KHNlbGYpIHsgOm4gfAoJCQkwTC50byhuKS5jb2xsZWN0IHsgOm0gfAoJCQkJKC0xTCBeIChtICsgbikpCgkJCQkqCgkJCQkoKG4gKyBtKS4hIC8gbi4hIC8gbS4hKQoJCQkJKgoJCQkJKChuIC0gbSArIDEpIC8gKG4gKyAxKSkKCQkJfS5zdW0uSW50ZWdlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _Integer_1(
          _sum_1(_collect_2(
            _to_2(0n, _n),
            sl.annotateFunction(function (_m) {
              /* Statements */
              return _asterisk_2(
                _asterisk_2(
                  _circumflexAccent_2(-1n, _plusSign_2(_m, _n)),
                  _solidus_2(
                    _solidus_2(
                      _exclamationMark_1(_plusSign_2(_n, _m)),
                      _exclamationMark_1(_n),
                    ),
                    _exclamationMark_1(_m),
                  ),
                ),
                _solidus_2(
                  _plusSign_2(_hyphenMinus_2(_n, _m), 1n),
                  _plusSign_2(_n, 1n),
                ),
              );
            }, ["m"]),
          )),
        );
      }, ["n"]),
    );
  }, ["self"]),
], [
  ["genocchiNumber"],
  ["n"],
  "eyA6biB8CgkJbGV0IGIgPSBuLmJlcm5vdWxsaU51bWJlcjsKCQkyTCAqICgxTCAtICgyTCBeIG4pKSAqIGIKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _b = _bernoulliNumber_1(_n);
    return _asterisk_2(
      _asterisk_2(2n, _hyphenMinus_2(1n, _circumflexAccent_2(2n, _n))),
      _b,
    );
  }, ["n"]),
], [
  ["gijswijtsSequence"],
  ["n"],
  "eyA6biB8CgkJbGV0IGsgPSB7IDpzIHwKCQkJbGV0IHogPSAxOwoJCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJCTEudG9EbyhzLnNpemUpIHsgOm0gfAoJCQkJCWxldCBpID0gMTsKCQkJCQlsZXQgeSA9IHMubGFzdChtKTsKCQkJCQlsZXQga2sgPSBzLnNpemUgLy8gbTsKCQkJCQkoa2sgPD0geikuaWZUcnVlIHsKCQkJCQkJei5yZXR1cm4KCQkJCQl9OwoJCQkJCXsKCQkJCQkJbGV0IGsgPSBzLnNpemU7CgkJCQkJCWxldCBhID0gayAtICgoaSArIDEpICogbSkgKyAxOwoJCQkJCQlsZXQgYiA9IGsgLSAoaSAqIG0pOwoJCQkJCQkoaSAqIG0gPCBrKSAmIHsgcy5jb3B5RnJvbVRvKGEsIGIpID0geSB9CgkJCQkJfS53aGlsZVRydWUgewoJCQkJCQlpIDo9IGkgKyAxCgkJCQkJfTsKCQkJCQl6IDo9IG1heCh6LCBpKQoJCQkJfTsKCQkJCW5pbAoJCQl9CgkJfTsKCQlsZXQgYW5zd2VyID0gWzFdOwoJCTIudG9EbyhuKSB7IDppIHwKCQkJYW5zd2VyLmFkZCEoayhhbnN3ZXIpKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k_1 = sl.annotateFunction(function (_s) {
      /* Statements */
      let _z = 1n;
      return _withReturn_1(sl.annotateFunction(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Function definition: _return_1",
        ); /* Statements */
        _toDo_3(
          1n,
          _size_1(_s),
          sl.annotateFunction(function (_m) {
            /* Statements */
            let _i = 1n;
            let _y = _last_2(_s, _m);
            let _kk = _solidusSolidus_2(_size_1(_s), _m);
            _ifTrue_2(
              _lessThanSignEqualsSign_2(_kk, _z),
              sl.annotateFunction(function () {
                /* Statements */
                return _return_1(_z);
              }, []),
            );
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                let _k = _size_1(_s);
                let _a = _plusSign_2(
                  _hyphenMinus_2(_k, _asterisk_2(_plusSign_2(_i, 1n), _m)),
                  1n,
                );
                let _b = _hyphenMinus_2(_k, _asterisk_2(_i, _m));
                return _ampersand_2(
                  _lessThanSign_2(_asterisk_2(_i, _m), _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_copyFromTo_3(_s, _a, _b), _y);
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _i = _plusSign_2(_i, 1n);
              }, []),
            );
            return _z = _max_2(_z, _i);
          }, ["m"]),
        );
        return null;
      }, ["return/1"]));
    }, ["s"]);
    sl.splArityCheck(_k_1, 1, "Initializer: _k_1");
    let _answer = [1n];
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(_answer, _k_1(_answer));
      }, ["i"]),
    );
    return _answer;
  }, ["n"]),
], [
  ["goebelsSequence"],
  ["m"],
  "eyA6bSB8CgkJbGV0IGEgPSBMaXN0KG0sIG5pbCk7CgkJMEwudG9EbyhtIC0gMUwpIHsgOm4gfAoJCQlhW24gKyAxTF0gOj0gKG4gPCAyTCkuaWYgewoJCQkJMUwKCQkJfSB7CgkJCQkwTC50byhuIC0gMUwpLnN1bSB7IDprIHwKCQkJCQlhW2sgKyAxTF0gXiAyTAoJCQkJfSAvLyAobiAtIDFMKQoJCQl9CgkJfTsKCQlhCgl9",
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _a = _List_2(_m, null);
    _toDo_3(
      0n,
      _hyphenMinus_2(_m, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _plusSign_2(_n, 1n),
          _if_3(
            _lessThanSign_2(_n, 2n),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidusSolidus_2(
                _sum_2(
                  _to_2(0n, _hyphenMinus_2(_n, 1n)),
                  sl.annotateFunction(function (_k) {
                    /* Statements */
                    return _circumflexAccent_2(
                      _at_2(_a, _plusSign_2(_k, 1n)),
                      2n,
                    );
                  }, ["k"]),
                ),
                _hyphenMinus_2(_n, 1n),
              );
            }, []),
          ),
        );
      }, ["n"]),
    );
    return _a;
  }, ["m"]),
], [
  ["golombsSequence"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSBMaXN0KG4sIDFMKTsKCQkyTC50b0RvKG4pIHsgOmkgfAoJCQlhW2ldIDo9IDFMICsgYVtpIC0gYVthW2kgLSAxTF1dXQoJCX07CgkJYQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _List_2(_n, 1n);
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _i,
          _plusSign_2(
            1n,
            _at_2(
              _a,
              _hyphenMinus_2(_i, _at_2(_a, _at_2(_a, _hyphenMinus_2(_i, 1n)))),
            ),
          ),
        );
      }, ["i"]),
    );
    return _a;
  }, ["n"]),
], [
  ["gouldsNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJMkwgXiBzZWxmLmhhbW1pbmdXZWlnaHQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(2n, _hammingWeight_1(_self));
  }, ["self"]),
], [
  ["gouldsSequence"],
  ["k"],
  "eyA6ayB8CgkJMEwudG8oayAtIDFMKS5jb2xsZWN0KAoJCQlnb3VsZHNOdW1iZXIvMQoJCSkKCX0=",
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _collect_2(_to_2(0n, _hyphenMinus_2(_k, 1n)), _gouldsNumber_1);
  }, ["k"]),
], [
  ["grahlSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCTAudG9EbyhzZWxmIC0gMUwpIHsgOm4gfAoJCQlsZXQgaSA9IDFMOwoJCQlsZXQgaiA9IDFMOwoJCQlsZXQgYiA9IElkZW50aXR5U2V0KCk7CgkJCXsKCQkJCW4gLSAoMkwgKiBpKSA+PSAwTAoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlsZXQgeCA9IGFuc3dlcltuIC0gKDJMICogaSkgKyAxTF07CgkJCQlsZXQgeSA9IGFuc3dlcltuIC0gaSArIDFMXTsKCQkJCWxldCB6ID0gKHkgKiAyTCkgLSB4OwoJCQkJYi5pbmNsdWRlISh6KTsKCQkJCWkgOj0gaSArIDFMOwoJCQkJewoJCQkJCWIuaW5jbHVkZXMoaikKCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQliLnJlbW92ZSEoaik7CgkJCQkJaiA6PSBqICsgMUwKCQkJCX0KCQkJfTsKCQkJYW5zd2VyLmFkZCEoaikKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _i = 1n;
        let _j = 1n;
        let _b = _IdentitySet_0();
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _hyphenMinus_2(_n, _asterisk_2(2n, _i)),
              0n,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _x = _at_2(
              _answer,
              _plusSign_2(_hyphenMinus_2(_n, _asterisk_2(2n, _i)), 1n),
            );
            let _y = _at_2(_answer, _plusSign_2(_hyphenMinus_2(_n, _i), 1n));
            let _z = _hyphenMinus_2(_asterisk_2(_y, 2n), _x);
            _includeInPlace_2(_b, _z);
            _i = _plusSign_2(_i, 1n);
            return _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _includes_2(_b, _j);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _removeInPlace_2(_b, _j);
                return _j = _plusSign_2(_j, 1n);
              }, []),
            );
          }, []),
        );
        return _addInPlace_2(_answer, _j);
      }, ["n"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["grahlSequence"],
  ["self", "kind"],
  "eyA6c2VsZiA6a2luZCB8CgkJa2luZC5jYXNlT2YoCgkJCVsKCQkJCSdTdGFubGV5JyAtPiB7IHNlbGYuZ3JhaGxTZXF1ZW5jZVN0YW5lbHkgfSwKCQkJCSdHcmFobCcgLT4geyBzZWxmLmdyYWhsU2VxdWVuY2UgfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _kind) {
    /* Statements */
    return _caseOf_2(_kind, [
      _hyphenMinusGreaterThanSign_2(
        "Stanley",
        sl.annotateFunction(function () {
          /* Statements */
          return _grahlSequenceStanely_1(_self);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Grahl",
        sl.annotateFunction(function () {
          /* Statements */
          return _grahlSequence_1(_self);
        }, []),
      ),
    ]);
  }, ["self", "kind"]),
], [
  ["grahlSequenceStanely"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCTBMLnRvRG8oc2VsZiAtIDFMKSB7IDpuIHwKCQkJbGV0IGkgPSAxTDsKCQkJbGV0IGogPSAxTDsKCQkJbGV0IGIgPSBJZGVudGl0eVNldCgpOwoJCQl7CgkJCQluIC0gKDJMICogaSkgPj0gMEwKCQkJfS53aGlsZVRydWUgewoJCQkJbGV0IHggPSBhbnN3ZXJbbiAtICgyTCAqIGkpICsgMUxdOwoJCQkJbGV0IHkgPSBhbnN3ZXJbbiAtIGkgKyAxTF07CgkJCQlsZXQgeiA9ICh5ICogMkwpIC0geDsKCQkJCWkgOj0gaSArIDFMOwoJCQkJKAoJCQkJCXggPD0geSAmIHsKCQkJCQkJeSA8PSB6CgkJCQkJfQoJCQkJKS5pZlRydWUgewoJCQkJCWIuaW5jbHVkZSEoeik7CgkJCQkJeyBiLmluY2x1ZGVzKGopIH0ud2hpbGVUcnVlIHsKCQkJCQkJaiA6PSBqICsgMUwKCQkJCQl9CgkJCQl9CgkJCX07CgkJCWFuc3dlci5hZGQhKGopCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _i = 1n;
        let _j = 1n;
        let _b = _IdentitySet_0();
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _hyphenMinus_2(_n, _asterisk_2(2n, _i)),
              0n,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _x = _at_2(
              _answer,
              _plusSign_2(_hyphenMinus_2(_n, _asterisk_2(2n, _i)), 1n),
            );
            let _y = _at_2(_answer, _plusSign_2(_hyphenMinus_2(_n, _i), 1n));
            let _z = _hyphenMinus_2(_asterisk_2(_y, 2n), _x);
            _i = _plusSign_2(_i, 1n);
            return _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_x, _y),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSignEqualsSign_2(_y, _z);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _includeInPlace_2(_b, _z);
                return _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _includes_2(_b, _j);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _j = _plusSign_2(_j, 1n);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
        return _addInPlace_2(_answer, _j);
      }, ["n"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["hammersleyPointSet"],
  ["d", "n"],
  "eyA6ZCA6biB8CgkJKGQgPSAyKS5pZiB7CgkJCTEudG8obikuY29sbGVjdCB7IDppIHwKCQkJCVtpLnZhbkRlckNvcnB1dE51bWJlcigyKSwgRnJhY3Rpb24oaSwgbildCgkJCX0KCQl9IHsKCQkJZC51bmltcGxlbWVudGVkQ2FzZSgnaGFtbWVyc2xleVBvaW50U2V0JykKCQl9Cgl9",
  sl.annotateFunction(function (_d, _n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_d, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _to_2(1n, _n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return [_vanDerCorputNumber_2(_i, 2n), _Fraction_2(_i, _n)];
          }, ["i"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_d, "hammersleyPointSet");
      }, []),
    );
  }, ["d", "n"]),
], [
  ["harmoniousNumber"],
  ["d", "n"],
  "eyA6ZCA6biB8CgkJbGV0IHggPSAyTDsKCQluLnRpbWVzUmVwZWF0IHsKCQkJeCA6PSAoMUwgKyB4KSBeICgxTCAvIChkICsgMUwpKQoJCX07CgkJeAoJfQ==",
  sl.annotateFunction(function (_d, _n) {
    /* Statements */
    let _x = 2n;
    _timesRepeat_2(
      _n,
      sl.annotateFunction(function () {
        /* Statements */
        return _x = _circumflexAccent_2(
          _plusSign_2(1n, _x),
          _solidus_2(1n, _plusSign_2(_d, 1n)),
        );
      }, []),
    );
    return _x;
  }, ["d", "n"]),
], [
  ["harmoniousNumber"],
  ["d"],
  "eyA6ZCB8CgkJZC5oYXJtb25pb3VzTnVtYmVyKDI1TCkKCX0=",
  sl.annotateFunction(function (_d) {
    /* Statements */
    return _harmoniousNumber_2(_d, 25n);
  }, ["d"]),
], [
  ["hofstadterQSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYvMSA9IHsgOm4gfAoJCQkobiA8PSAyTCkuaWYgewoJCQkJMUwKCQkJfSB7CgkJCQlmKG4gLSBmKG4gLSAxTCkpICsgZihuIC0gZihuIC0gMkwpKQoJCQl9CgkJfS5tZW1vaXplKHRydWUpOwoJCTEudG8oc2VsZikuY29sbGVjdChmLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _f_1(_hyphenMinus_2(_n, _f_1(_hyphenMinus_2(_n, 1n)))),
              _f_1(_hyphenMinus_2(_n, _f_1(_hyphenMinus_2(_n, 2n)))),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _collect_2(_to_2(1n, _self), _f_1);
  }, ["self"]),
], [
  ["inventorySequence"],
  ["terms"],
  "eyA6dGVybXMgfAoJCWxldCBudW1iZXIgPSAwTDsKCQlsZXQgYW5zd2VyID0gWzBMXTsKCQlsZXQgaW52ZW50b3J5ID0gTXVsdGlzZXQoWzBMXSwgPT0pOwoJCTJMLnRvRG8odGVybXMpIHsgOm4gfAoJCQlsZXQgY291bnQgPSBpbnZlbnRvcnkub2NjdXJyZW5jZXNPZihudW1iZXIpOwoJCQludW1iZXIgOj0gKGNvdW50ID0gMEwpLmlmIHsKCQkJCTBMCgkJCX0gewoJCQkJbnVtYmVyICsgMUwKCQkJfTsKCQkJYW5zd2VyLmFkZCEoY291bnQpOwoJCQlpbnZlbnRvcnkuYWRkIShjb3VudCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_terms) {
    /* Statements */
    let _number = 0n;
    let _answer = [0n];
    let _inventory = _Multiset_2([0n], _equalsSignEqualsSign_2);
    _toDo_3(
      2n,
      _terms,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _count = _occurrencesOf_2(_inventory, _number);
        _number = _if_3(
          _equalsSign_2(_count, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_number, 1n);
          }, []),
        );
        _addInPlace_2(_answer, _count);
        return _addInPlace_2(_inventory, _count);
      }, ["n"]),
    );
    return _answer;
  }, ["terms"]),
], [
  ["isHarshadNumber"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJc2VsZi5kaXZpc2libGUoCgkJCXNlbGYuaW50ZWdlckRpZ2l0cyhiYXNlKS5zdW0KCQkpCgl9",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _divisible_2(_self, _sum_1(_integerDigits_2(_self, _base)));
  }, ["self", "base"]),
], [
  ["isHarshadNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0hhcnNoYWROdW1iZXIoMTApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isHarshadNumber_2(_self, 10n);
  }, ["self"]),
], [
  ["isPoliteNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Bvc2l0aXZlICYgewoJCQlzZWxmLmlzUG93ZXJPZlR3by5ub3QKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPositive_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isPowerOfTwo_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["isPracticalNumber"],
  ["n"],
  "eyA6biB8CgkJbGV0IHByb2R1Y3QgPSAxOwoJCSgKCQkJbiA8IDEgfCB7CgkJCQluID4gMSAmIHsKCQkJCQluLmlzT2RkCgkJCQl9CgkJCX0KCQkpLmlmIHsKCQkJZmFsc2UKCQl9IHsKCQkJKG4gPSAxKS5pZiB7CgkJCQl0cnVlCgkJCX0gewoJCQkJbGV0IGZhY3RvcnMgPSBmYWN0b3JJbnRlZ2VyKG4pOwoJCQkJbGV0IFtwLCBlXSA9IGZhY3RvcnMudHJhbnNwb3NlOwoJCQkJbGV0IGkgPSAxOwoJCQkJbGV0IG9rID0gdHJ1ZTsKCQkJCXsKCQkJCQlvayAmIHsKCQkJCQkJaSA8PSBwLnNpemUKCQkJCQl9CgkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJKHBbaV0gPiAoMSArIGRpdmlzb3JTaWdtYSgxLCBwcm9kdWN0KSkpLmlmIHsKCQkJCQkJb2sgOj0gZmFsc2UKCQkJCQl9IHsKCQkJCQkJcHJvZHVjdCA6PSBwcm9kdWN0ICogKHBbaV0gXiBlW2ldKTsKCQkJCQkJaSA6PSBpICsgMQoJCQkJCX0KCQkJCX07CgkJCQlvawoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _product = 1n;
    return _if_3(
      _verticalLine_2(
        _lessThanSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _ampersand_2(
            _greaterThanSign_2(_n, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _isOdd_1(_n);
            }, []),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return true;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _factors = _factorInteger_1(_n);
            let __SplVar3 = _assertIsOfSize_2(_transpose_1(_factors), 2n);
            let _p = _at_2(__SplVar3, 1n);
            let _e = _at_2(__SplVar3, 2n);
            let _i = 1n;
            let _ok = true;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _ok,
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSignEqualsSign_2(_i, _size_1(_p));
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _greaterThanSign_2(
                    _at_2(_p, _i),
                    _plusSign_2(1n, _divisorSigma_2(1n, _product)),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _ok = false;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _product = _asterisk_2(
                      _product,
                      _circumflexAccent_2(_at_2(_p, _i), _at_2(_e, _i)),
                    );
                    return _i = _plusSign_2(_i, 1n);
                  }, []),
                );
              }, []),
            );
            return _ok;
          }, []),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["isPureCollatzNumber"],
  ["n"],
  "eyA6biB8CgkJKG4gIT0gMikgJiB7CgkJCWxldCBtID0gbiAtIDE7CgkJCTAudG8obSkubm9uZVNhdGlzZnkgeyA6aSB8CgkJCQlpLmNvbGxhdHpTZXF1ZW5jZS5pbmNsdWRlcyhuKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _exclamationMarkEqualsSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _hyphenMinus_2(_n, 1n);
        return _noneSatisfy_2(
          _to_2(0n, _m),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _includes_2(_collatzSequence_1(_i), _n);
          }, ["i"]),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["jacobsthalNumber"],
  ["n"],
  "eyA6biB8CgkJKCgyIF4gbikgLSAoLTEgXiBuKSkgLyAzCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_2(_circumflexAccent_2(2n, _n), _circumflexAccent_2(-1n, _n)),
      3n,
    );
  }, ["n"]),
], [
  ["josephusProblem"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKGsgPSAyKS5pZiB7CgkJCWZyb21EaWdpdHMocm90YXRlTGVmdChpbnRlZ2VyRGlnaXRzKG4sIDIpLCAxKSwgMikKCQl9IHsKCQkJKG4gPD0gMSkuaWYgewoJCQkJbgoJCQl9IHsKCQkJCWxldCBtID0gbW9kKGpvc2VwaHVzUHJvYmxlbShuIC0gMSwgaykgKyBrLCBuKTsKCQkJCShtICE9IDApLmlmIHsKCQkJCQltCgkJCQl9IHsKCQkJCQluCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_k, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _fromDigits_2(_rotateLeft_2(_integerDigits_2(_n, 2n), 1n), 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _mod_2(
              _plusSign_2(_josephusProblem_2(_hyphenMinus_2(_n, 1n), _k), _k),
              _n,
            );
            return _if_3(
              _exclamationMarkEqualsSign_2(_m, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _m;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _n;
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "k"]),
], [
  ["josephusSequence"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IHogPSBbXTsKCQl7IDp4IHwKCQkJbGV0IHkgPSB4LnJvdGF0ZUxlZnQoayk7CgkJCXouYWRkISh5LnJlbW92ZUxhc3QhKTsKCQkJeQoJCX0uaXRlcmF0ZShbMSAuLiBuXSwgbik7CgkJegoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _z = [];
    _iterate_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _y = _rotateLeft_2(_x, _k);
        _addInPlace_2(_z, _removeLastInPlace_1(_y));
        return _y;
      }, ["x"]),
      _listRange_2(1n, _n),
      _n,
    );
    return _z;
  }, ["n", "k"]),
], [
  ["jugglerMap"],
  ["n"],
  "eyA6biB8CgkJbi5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQluLmlzRXZlbi5pZiB7CgkJCQluLmlzcXJ0CgkJCX0gewoJCQkJbGV0IG0gPSBuLmN1YmU7CgkJCQltLmlzcXJ0CgkJCX0KCQl9IHsKCQkJbi5lcnJvcignanVnZ2xlck1hcDogbm90IHNtYWxsIGludGVnZXInKQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isEven_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _isqrt_1(_n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _cube_1(_n);
            return _isqrt_1(_m);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "jugglerMap: not small integer");
      }, []),
    );
  }, ["n"]),
], [
  ["jugglerSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAxKS5pZiB7CgkJCVtdCgkJfSB7CgkJCWxldCBuID0gc2VsZjsKCQkJbGV0IGEgPSBbbl07CgkJCXsgbiAhPSAxIH0ud2hpbGVUcnVlIHsKCQkJCW4gOj0gbi5qdWdnbGVyTWFwOwoJCQkJbi5pc0Zpbml0ZS5pZkZhbHNlIHsKCQkJCQlzZWxmLmVycm9yKCdqdWdnbGVyU2VxdWVuY2U6IG5vdCBmaW5pdGUnLCBbbl0pCgkJCQl9OwoJCQkJYS5hZGQhKG4pCgkJCX07CgkJCWEKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _self;
        let _a = [_n];
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_n, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _n = _jugglerMap_1(_n);
            _ifFalse_2(
              _isFinite_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_3(_self, "jugglerSequence: not finite", [_n]);
              }, []),
            );
            return _addInPlace_2(_a, _n);
          }, []),
        );
        return _a;
      }, []),
    );
  }, ["self"]),
], [
  ["kaprekarMap"],
  ["self", "base", "fixedLength"],
  "eyA6c2VsZiA6YmFzZSA6Zml4ZWRMZW5ndGggfAoJCWxldCBkID0gc2VsZi5pbnRlZ2VyRGlnaXRzKGJhc2UpOwoJCWZpeGVkTGVuZ3RoLmlmTm90TmlsIHsKCQkJZCA6PSBkLnBhZExlZnQoW2ZpeGVkTGVuZ3RoXSwgMEwpCgkJfTsKCQlkLnNvcnQoaXNHcmVhdGVyLzIpLmZyb21EaWdpdHMoYmFzZSkgLSBkLnNvcnQoaXNMZXNzLzIpLmZyb21EaWdpdHMoYmFzZSkKCX0=",
  sl.annotateFunction(function (_self, _base, _fixedLength) {
    /* Statements */
    let _d = _integerDigits_2(_self, _base);
    _ifNotNil_2(
      _fixedLength,
      sl.annotateFunction(function () {
        /* Statements */
        return _d = _padLeft_3(_d, [_fixedLength], 0n);
      }, []),
    );
    return _hyphenMinus_2(
      _fromDigits_2(_sort_2(_d, _isGreater_2), _base),
      _fromDigits_2(_sort_2(_d, _isLess_2), _base),
    );
  }, ["self", "base", "fixedLength"]),
], [
  ["kaprekarMap"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJc2VsZi5rYXByZWthck1hcChiYXNlLCBuaWwpCgl9",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _kaprekarMap_3(_self, _base, null);
  }, ["self", "base"]),
], [
  ["kaprekarMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rYXByZWthck1hcCgxMEwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _kaprekarMap_2(_self, 10n);
  }, ["self"]),
], [
  ["kaprekarSequence"],
  ["self", "base", "fixedLength"],
  "eyA6c2VsZiA6YmFzZSA6Zml4ZWRMZW5ndGggfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQl7CgkJCWFuc3dlci5pbmNsdWRlcyhzZWxmKQoJCX0ud2hpbGVGYWxzZSB7CgkJCWFuc3dlci5hZGQhKHNlbGYpOwoJCQlzZWxmIDo9IHNlbGYua2FwcmVrYXJNYXAoYmFzZSwgZml4ZWRMZW5ndGgpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _base, _fixedLength) {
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
        return _self = _kaprekarMap_3(_self, _base, _fixedLength);
      }, []),
    );
    return _answer;
  }, ["self", "base", "fixedLength"]),
], [
  ["kaprekarSequence"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJc2VsZi5rYXByZWthclNlcXVlbmNlKGJhc2UsIG5pbCkKCX0=",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _kaprekarSequence_3(_self, _base, null);
  }, ["self", "base"]),
], [
  ["kaprekarSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rYXByZWthclNlcXVlbmNlKDEwTCwgbmlsKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _kaprekarSequence_3(_self, 10n, null);
  }, ["self"]),
], [
  ["kolakoskiSequence"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSBbMUwgMkwgMkxdOwoJCVszTCAuLiBuXS5pbmplY3RJbnRvKGEpIHsgOmkgOmogfAoJCQlpICsrIExpc3QoaVtqXSwgbW9kKGosIDJMLCAxTCkpCgkJfS50YWtlKG4pCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = [1n, 2n, 2n];
    return _take_2(
      _injectInto_3(
        _listRange_2(3n, _n),
        _a,
        sl.annotateFunction(function (_i, _j) {
          /* Statements */
          return _plusSignPlusSign_2(
            _i,
            _List_2(_at_2(_i, _j), _mod_3(_j, 2n, 1n)),
          );
        }, ["i", "j"]),
      ),
      _n,
    );
  }, ["n"]),
], [
  ["kolakoskiSequence"],
  ["k", "s"],
  "eyA6ayA6cyB8CgkJbGV0IG4gPSBzLnNpemU7CgkJbGV0IGEgPSBbXTsKCQlsZXQgaSA9IDFMOwoJCXsKCQkJYS5zaXplIDwgawoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IGogPSAoaSAtIDFMKSAlIG4gKyAxTDsKCQkJbGV0IHUgPSAoaSA+IGEuc2l6ZSkuaWYgeyBzIH0geyBhIH07CgkJCWxldCBtID0gdVtpXTsKCQkJYSA6PSBhICsrIExpc3QobSwgc1tqXSk7CgkJCWkgOj0gaSArIDFMCgkJfTsKCQkoYS5zaXplID0gaykuaWYgewoJCQlhCgkJfSB7CgkJCWEudGFrZShrKQoJCX0KCX0=",
  sl.annotateFunction(function (_k, _s) {
    /* Statements */
    let _n = _size_1(_s);
    let _a = [];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_a), _k);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _j = _plusSign_2(_percentSign_2(_hyphenMinus_2(_i, 1n), _n), 1n);
        let _u = _if_3(
          _greaterThanSign_2(_i, _size_1(_a)),
          sl.annotateFunction(function () {
            /* Statements */
            return _s;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _a;
          }, []),
        );
        let _m = _at_2(_u, _i);
        _a = _plusSignPlusSign_2(_a, _List_2(_m, _at_2(_s, _j)));
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _if_3(
      _equalsSign_2(_size_1(_a), _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _take_2(_a, _k);
      }, []),
    );
  }, ["k", "s"]),
], [
  ["lookAndSay"],
  ["n", "b"],
  "eyA6biA6YiB8CgkJbi5pbnRlZ2VyRGlnaXRzKGIpCgkJLnNwbGl0KGlzRXF1YWwvMikKCQkuY29sbGVjdENhdGVuYXRlIHsgOnggfAoJCQlbeC5zaXplLCB4LmZpcnN0XQoJCX0KCX0=",
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    return _collectCatenate_2(
      _split_2(_integerDigits_2(_n, _b), _isEqual_2),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return [_size_1(_x), _first_1(_x)];
      }, ["x"]),
    );
  }, ["n", "b"]),
], [
  ["lookAndSay"],
  ["n"],
  "eyA6biB8CgkJbi5sb29rQW5kU2F5KDEwTCkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _lookAndSay_2(_n, 10n);
  }, ["n"]),
], [
  ["lookAndSaySequence"],
  ["m", "k"],
  "eyA6bSA6ayB8CgkJay5jYXNlT2YoCgkJCVsKCQkJCSdBJyAtPiB7CgkJCQkJeyA6biB8CgkJCQkJCW4uc3BsaXQoaXNFcXVhbC8yKQoJCQkJCQkuY29sbGVjdENhdGVuYXRlIHsgOnggfAoJCQkJCQkJW3guc2l6ZSwgeC5maXJzdF0KCQkJCQkJfQoJCQkJCX0ubmVzdExpc3QoWzFMXSwgbSAtIDFMKQoJCQkJfSwKCQkJCSdMUycgLT4gewoJCQkJCTBMLnRvKG0gLSAxTCkuY29sbGVjdChsb29rQW5kU2F5LzEpCgkJCQl9CgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_m, _k) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _nestList_3(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _collectCatenate_2(
                _split_2(_n, _isEqual_2),
                sl.annotateFunction(function (_x) {
                  /* Statements */
                  return [_size_1(_x), _first_1(_x)];
                }, ["x"]),
              );
            }, ["n"]),
            [1n],
            _hyphenMinus_2(_m, 1n),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "LS",
        sl.annotateFunction(function () {
          /* Statements */
          return _collect_2(_to_2(0n, _hyphenMinus_2(_m, 1n)), _lookAndSay_1);
        }, []),
      ),
    ]);
  }, ["m", "k"]),
], [
  ["mallowsSequence"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSBMaXN0KG4sIDEpOwoJCTMudG9EbyhuKSB7IDppIHwKCQkJYVtpXSA6PSBhW2FbaSAtIDJdXSArIGFbaSAtIGFbaSAtIDJdXQoJCX07CgkJYQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _List_2(_n, 1n);
    _toDo_3(
      3n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _i,
          _plusSign_2(
            _at_2(_a, _at_2(_a, _hyphenMinus_2(_i, 2n))),
            _at_2(_a, _hyphenMinus_2(_i, _at_2(_a, _hyphenMinus_2(_i, 2n)))),
          ),
        );
      }, ["i"]),
    );
    return _a;
  }, ["n"]),
], [
  ["mersennePrimeExponent"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZWdlclsKCQkJMiAzIDUgNyAxMyAxNyAxOSAzMSA2MSA4OQoJCQkxMDcgMTI3IDUyMSA2MDcgMTI3OSAyMjAzIDIyODEgMzIxNyA0MjUzIDQ0MjMKCQkJOTY4OSA5OTQxIDExMjEzIDE5OTM3IDIxNzAxIDIzMjA5IDQ0NDk3IDg2MjQzIDExMDUwMyAxMzIwNDkKCQkJMjE2MDkxIDc1NjgzOSA4NTk0MzMgMTI1Nzc4NyAxMzk4MjY5IDI5NzYyMjEgMzAyMTM3NyA2OTcyNTkzIDEzNDY2OTE3IDIwOTk2MDExCgkJCTI0MDM2NTgzIDI1OTY0OTUxIDMwNDAyNDU3IDMyNTgyNjU3IDM3MTU2NjY3IDQyNjQzODAxIDQzMTEyNjA5IDU3ODg1MTYxIDc0MjA3MjgxIDc3MjMyOTE3CgkJXS5hdChzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(
      _Integer_1([
        2n,
        3n,
        5n,
        7n,
        13n,
        17n,
        19n,
        31n,
        61n,
        89n,
        107n,
        127n,
        521n,
        607n,
        1279n,
        2203n,
        2281n,
        3217n,
        4253n,
        4423n,
        9689n,
        9941n,
        11213n,
        19937n,
        21701n,
        23209n,
        44497n,
        86243n,
        110503n,
        132049n,
        216091n,
        756839n,
        859433n,
        1257787n,
        1398269n,
        2976221n,
        3021377n,
        6972593n,
        13466917n,
        20996011n,
        24036583n,
        25964951n,
        30402457n,
        32582657n,
        37156667n,
        42643801n,
        43112609n,
        57885161n,
        74207281n,
        77232917n,
      ]),
      _self,
    );
  }, ["self"]),
], [
  ["moserDeBruijnSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwudG9Db2xsZWN0KHNlbGYgLSAxTCkgeyA6biB8CgkJCW4uaW50ZWdlckRpZ2l0cygyTCkucmlmZmxlKFswTF0pLmZyb21EaWdpdHMoMkwpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _fromDigits_2(_riffle_2(_integerDigits_2(_n, 2n), [0n]), 2n);
      }, ["n"]),
    );
  }, ["self"]),
], [
  ["motzkinNumber"],
  ["k"],
  "eyA6ayB8CgkJay5tb3R6a2luU2VxdWVuY2UubGFzdAoJfQ==",
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _last_1(_motzkinSequence_1(_k));
  }, ["k"]),
], [
  ["motzkinSequence"],
  ["k"],
  "eyA6ayB8CgkJbGV0IHMgPSBbMUwsIDFMXTsKCQkyTC50b0RvKGsgLSAxTCkgeyA6biB8CgkJCWxldCBhID0gKCgyTCAqIG4pICsgMUwpIC8gKG4gKyAyTCk7CgkJCWxldCBiID0gKCgzTCAqIG4pIC0gM0wpIC8gKG4gKyAyTCk7CgkJCWxldCBjID0gKGEgKiBzW25dKSArIChiICogc1tuIC0gMUxdKTsKCQkJcy5hZGQhKAoJCQkJSW50ZWdlcihjKQoJCQkpCgkJfTsKCQlzCgl9",
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _s = [1n, 1n];
    _toDo_3(
      2n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _a = _solidus_2(
          _plusSign_2(_asterisk_2(2n, _n), 1n),
          _plusSign_2(_n, 2n),
        );
        let _b = _solidus_2(
          _hyphenMinus_2(_asterisk_2(3n, _n), 3n),
          _plusSign_2(_n, 2n),
        );
        let _c = _plusSign_2(
          _asterisk_2(_a, _at_2(_s, _n)),
          _asterisk_2(_b, _at_2(_s, _hyphenMinus_2(_n, 1n))),
        );
        return _addInPlace_2(_s, _Integer_1(_c));
      }, ["n"]),
    );
    return _s;
  }, ["k"]),
], [
  ["narayanaSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFsxTCAxTCAxTF07CgkJNEwudG9EbyhzZWxmKSB7IDppIHwKCQkJYW5zd2VyLmFkZCEoYW5zd2VyW2kgLSAxTF0gKyBhbnN3ZXJbaSAtIDNMXSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [1n, 1n, 1n];
    _toDo_3(
      4n,
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _plusSign_2(
            _at_2(_answer, _hyphenMinus_2(_i, 1n)),
            _at_2(_answer, _hyphenMinus_2(_i, 3n)),
          ),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["noergaardInfinitySequence"],
  ["self", "variant"],
  "eyA6c2VsZiA6dmFyaWFudCB8CgkJdmFyaWFudC5jYXNlT2YoCgkJCVsKCQkJCSdBJyAtPiB7CgkJCQkJbGV0IGYvMSA9IHsgOm4gfAoJCQkJCQlbCgkJCQkJCQl7IG4gPSAwTCB9IC0+IHsgMEwgfSwKCQkJCQkJCXsgbiAlIDJMID0gMEwgfSAtPiB7IDBMIC0gZihuIC8vIDJMKSB9LAoJCQkJCQkJeyBuICUgMkwgPSAxTCB9IC0+IHsgZigobiAtIDFMKSAvLyAyTCkgKyAxTCB9CgkJCQkJCV0ud2hpY2gKCQkJCQl9Lm1lbW9pemUodHJ1ZSk7CgkJCQkJMEwudG9Db2xsZWN0KHNlbGYgLSAxTCwgZi8xKQoJCQkJfSwKCQkJCSdCJyAtPiB7CgkJCQkJbGV0IGYvMSA9IHsgOm4gfAoJCQkJCQlbCgkJCQkJCQl7IG4gPSAwTCB9IC0+ICB7IDBMIH0sCgkJCQkJCQl7IG4gJSAzTCA9IDBMIH0gLT4geyAwTCAtIGYobiAvLyAzTCkgfSwKCQkJCQkJCXsgbiAlIDNMID0gMUwgfSAtPiB7IGYobiAvLyAzTCkgLSAyTCB9LAoJCQkJCQkJeyBuICUgM0wgPSAyTCB9IC0+IHsgZihuIC8vIDNMKSAtIDFMIH0KCQkJCQkJXS53aGljaAoJCQkJCX0ubWVtb2l6ZSh0cnVlKTsKCQkJCQkwTC50b0NvbGxlY3Qoc2VsZiAtIDFMLCBmLzEpCgkJCQl9LAoJCQkJJ0MnIC0+IHsKCQkJCQlsZXQgZi8xID0geyA6biB8CgkJCQkJCVsKCQkJCQkJCXsgbiA9IDBMIH0gLT4gIHsgMEwgfSwKCQkJCQkJCXsgbiAlIDMgPSAwTCB9IC0+IHsgMEwgLSBmKG4gLy8gM0wpIH0sCgkJCQkJCQl7IG4gJSAzID0gMUwgfSAtPiB7IGYobiAvLyAzTCkgLSAzTCB9LAoJCQkJCQkJeyBuICUgMyA9IDJMIH0gLT4geyAtMkwgLSBmKG4gLy8gM0wpIH0KCQkJCQkJXS53aGljaAoJCQkJCX0ubWVtb2l6ZSh0cnVlKTsKCQkJCQkwTC50b0NvbGxlY3Qoc2VsZiAtIDFMLCBmLzEpCgkJCQl9LAoJCQkJJ1onIC0+IHsKCQkJCQlsZXQgZi8xID0geyA6biB8CgkJCQkJCVsKCQkJCQkJCXsgbiA9IDBMIH0gLT4gIHsgMEwgfSwKCQkJCQkJCXsgbiAlIDQgPSAwTCB9IC0+IHsgZihuIC8vIDRMKSB9LAoJCQkJCQkJeyBuICUgNCA9IDFMIH0gLT4geyBmKG4gLy8gNEwpIC0gMkwgfSwKCQkJCQkJCXsgbiAlIDQgPSAyTCB9IC0+IHsgLTFMIC0gZihuIC8vIDRMKSB9LAoJCQkJCQkJeyBuICUgNCA9IDNMIH0gLT4geyAyTCArIGYobiAvLyA0TCkgfQoJCQkJCQldLndoaWNoCgkJCQkJfS5tZW1vaXplKHRydWUpOwoJCQkJCTBMLnRvQ29sbGVjdChzZWxmIC0gMUwsIGYvMSkKCQkJCX0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _variant) {
    /* Statements */
    return _caseOf_2(_variant, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          let _f_1 = _memoize_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_n, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 2n), 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(0n, _f_1(_solidusSolidus_2(_n, 2n)));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 2n), 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(
                      _f_1(_solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n)),
                      1n,
                    );
                  }, []),
                ),
              ]);
            }, ["n"]),
            true,
          );
          sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
          return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _f_1);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _f_1 = _memoize_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_n, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(0n, _f_1(_solidusSolidus_2(_n, 3n)));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_f_1(_solidusSolidus_2(_n, 3n)), 2n);
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 2n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_f_1(_solidusSolidus_2(_n, 3n)), 1n);
                  }, []),
                ),
              ]);
            }, ["n"]),
            true,
          );
          sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
          return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _f_1);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "C",
        sl.annotateFunction(function () {
          /* Statements */
          let _f_1 = _memoize_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_n, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(0n, _f_1(_solidusSolidus_2(_n, 3n)));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_f_1(_solidusSolidus_2(_n, 3n)), 3n);
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 2n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(-2n, _f_1(_solidusSolidus_2(_n, 3n)));
                  }, []),
                ),
              ]);
            }, ["n"]),
            true,
          );
          sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
          return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _f_1);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Z",
        sl.annotateFunction(function () {
          /* Statements */
          let _f_1 = _memoize_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_n, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 4n), 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _f_1(_solidusSolidus_2(_n, 4n));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 4n), 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_f_1(_solidusSolidus_2(_n, 4n)), 2n);
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 4n), 2n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(-1n, _f_1(_solidusSolidus_2(_n, 4n)));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 4n), 3n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(2n, _f_1(_solidusSolidus_2(_n, 4n)));
                  }, []),
                ),
              ]);
            }, ["n"]),
            true,
          );
          sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
          return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _f_1);
        }, []),
      ),
    ]);
  }, ["self", "variant"]),
], [
  ["noergaardInfinitySequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub2VyZ2FhcmRJbmZpbml0eVNlcXVlbmNlKCdBJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _noergaardInfinitySequence_2(_self, "A");
  }, ["self"]),
], [
  ["noergaardRhythmicInfinitySystem"],
  ["n"],
  "eyA6biB8CgkJbGV0IHogPSBbM0xdOwoJCTFMLnRvRG8obiAtIDFMKSB7IDppIHwKCQkJei5hZGQhKAoJCQkJKAoJCQkJCWkuaW50ZWdlckRpZ2l0cygyTCkKCQkJCQkuc3BsaXQoaXNFcXVhbC8yKQoJCQkJCS5zaXplICsgNEwKCQkJCSkuZmlib25hY2NpCgkJCSkKCQl9OwoJCXoKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _z = [3n];
    _toDo_3(
      1n,
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _z,
          _fibonacci_1(
            _plusSign_2(
              _size_1(_split_2(_integerDigits_2(_i, 2n), _isEqual_2)),
              4n,
            ),
          ),
        );
      }, ["i"]),
    );
    return _z;
  }, ["n"]),
], [
  ["padovanSequence"],
  ["self", "initial"],
  "eyA6c2VsZiA6aW5pdGlhbCB8CgkJbGV0IGFuc3dlciA9IGluaXRpYWwuY29weTsKCQk0TC50b0RvKHNlbGYpIHsgOmkgfAoJCQlhbnN3ZXIuYWRkIShhbnN3ZXJbaSAtIDJMXSArIGFuc3dlcltpIC0gM0xdKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _initial) {
    /* Statements */
    let _answer = _copy_1(_initial);
    _toDo_3(
      4n,
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _plusSign_2(
            _at_2(_answer, _hyphenMinus_2(_i, 2n)),
            _at_2(_answer, _hyphenMinus_2(_i, 3n)),
          ),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self", "initial"]),
], [
  ["padovanSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYWRvdmFuU2VxdWVuY2UoWzFMIDFMIDFMXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _padovanSequence_2(_self, [1n, 1n, 1n]);
  }, ["self"]),
], [
  ["periodDoublingSequence"],
  ["n"],
  "eyA6biB8CgkJbGV0IGsgPSBuLmxvZygyTCkuY2VpbGluZzsKCQlbCgkJCTBMIC0+IFswTCAxTF0sCgkJCTFMIC0+IFswTCAwTF0KCQldLnN1YnN0aXR1dGlvblN5c3RlbShbMEwgMUxdLCBrKQoJCS5sYXN0CgkJLmZpcnN0KG4pCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = _ceiling_1(_log_2(_n, 2n));
    return _first_2(
      _last_1(
        _substitutionSystem_3(
          [
            _hyphenMinusGreaterThanSign_2(0n, [0n, 1n]),
            _hyphenMinusGreaterThanSign_2(1n, [0n, 0n]),
          ],
          [0n, 1n],
          _k,
        ),
      ),
      _n,
    );
  }, ["n"]),
], [
  ["perrinSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYWRvdmFuU2VxdWVuY2UoWzNMIDBMIDJMXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _padovanSequence_2(_self, [3n, 0n, 2n]);
  }, ["self"]),
], [
  ["pinnDSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBNYXAgeyA6biB8CgkJCShuIDwgM0wpLmlmIHsKCQkJCTFMCgkJCX0gewoJCQkJYVthW24gLSAxTF1dICsgYVtuIC0gYVtuIC0gMkxdIC0gMUxdCgkJCX0KCQl9OwoJCWFbMUwgLi4gc2VsZl0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_n, 3n),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _at_2(_a, _at_2(_a, _hyphenMinus_2(_n, 1n))),
            _at_2(
              _a,
              _hyphenMinus_2(
                _hyphenMinus_2(_n, _at_2(_a, _hyphenMinus_2(_n, 2n))),
                1n,
              ),
            ),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _self));
  }, ["self"]),
], [
  ["politeness"],
  ["n"],
  "eyA6biB8CgkJKG4uZGl2aXNvcnMuY291bnQoaXNPZGQvMSkgLSAxTCkubWF4KDBMKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _max_2(_hyphenMinus_2(_count_2(_divisors_1(_n), _isOdd_1), 1n), 0n);
  }, ["n"]),
], [
  ["rationalUnrank"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJbS5jYXNlT2YoCgkJCVsKCQkJCSdDYW5vbmljYWwnIC0+IHsKCQkJCQlGcmFjdGlvbigKCQkJCQkJbi5vZWlzQTAyMDY1MiwKCQkJCQkJbi5vZWlzQTAyMDY1MwoJCQkJCSkKCQkJCX0sCgkJCQknQ2Fsa2luV2lsZicgLT4gewoJCQkJCUZyYWN0aW9uKAoJCQkJCQluLnN0ZXJuQnJvY290TnVtYmVyLAoJCQkJCQkobiArIDFMKS5zdGVybkJyb2NvdE51bWJlcgoJCQkJCSkKCQkJCX0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _caseOf_2(_m, [
      _hyphenMinusGreaterThanSign_2(
        "Canonical",
        sl.annotateFunction(function () {
          /* Statements */
          return _Fraction_2(_oeisA020652_1(_n), _oeisA020653_1(_n));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "CalkinWilf",
        sl.annotateFunction(function () {
          /* Statements */
          return _Fraction_2(
            _sternBrocotNumber_1(_n),
            _sternBrocotNumber_1(_plusSign_2(_n, 1n)),
          );
        }, []),
      ),
    ]);
  }, ["n", "m"]),
], [
  ["recamanSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZiwgMEwpOwoJCWxldCBzZWVuID0gU2V0KFswTF0sID09KTsKCQkxTC50b0RvKHNlbGYgLSAxTCkgeyA6biB8CgkJCWxldCBuZXh0SXRlbSA9IGFuc3dlcltuXSAtIG47CgkJCSgKCQkJCShuZXh0SXRlbSA8PSAwTCkgfCB7CgkJCQkJc2Vlbi5pbmNsdWRlcyhuZXh0SXRlbSkKCQkJCX0KCQkJKS5pZlRydWUgewoJCQkJbmV4dEl0ZW0gOj0gYW5zd2VyW25dICsgbgoJCQl9OwoJCQlhbnN3ZXJbbiArIDFMXSA6PSBuZXh0SXRlbTsKCQkJc2Vlbi5pbmNsdWRlIShuZXh0SXRlbSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_self, 0n);
    let _seen = _Set_2([0n], _equalsSignEqualsSign_2);
    _toDo_3(
      1n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _nextItem = _hyphenMinus_2(_at_2(_answer, _n), _n);
        _ifTrue_2(
          _verticalLine_2(
            _lessThanSignEqualsSign_2(_nextItem, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _includes_2(_seen, _nextItem);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _nextItem = _plusSign_2(_at_2(_answer, _n), _n);
          }, []),
        );
        _putInPlace_3(_answer, _plusSign_2(_n, 1n), _nextItem);
        return _includeInPlace_2(_seen, _nextItem);
      }, ["n"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["regularPaperfoldingSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwudG9Db2xsZWN0KHNlbGYgLSAxTCkgeyA6biB8CgkJCWxldCBhID0gbiArIDFMOwoJCQlsZXQgYiA9IDJMIF4gaW50ZWdlckV4cG9uZW50KGEsIDJMKTsKCQkJbGV0IGMgPSAoKGEgLyBiKSAtIDFMKSAvIDJMOwoJCQljLmlzRXZlbi5ib29sZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _a = _plusSign_2(_n, 1n);
        let _b = _circumflexAccent_2(2n, _integerExponent_2(_a, 2n));
        let _c = _solidus_2(_hyphenMinus_2(_solidus_2(_a, _b), 1n), 2n);
        return _boole_1(_isEven_1(_c));
      }, ["n"]),
    );
  }, ["self"]),
], [
  ["repunit"],
  ["n", "b"],
  "eyA6biA6YiB8CgkJKGIgXiBuIC0gMUwpIC8gKGIgLSAxTCkKCX0=",
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_2(_circumflexAccent_2(_b, _n), 1n),
      _hyphenMinus_2(_b, 1n),
    );
  }, ["n", "b"]),
], [
  ["rowlandsSequence"],
  ["k", "m", "f/2"],
  "eyA6ayA6bSA6Zi8yIHwKCQl7IDphIDpuIHwKCQkJYVtuIC0gMUxdICsgZihhW24gLSAxTF0sIG4pCgkJfS5yZWN1cnJlbmNlVGFibGUoW2tdLCBtKQoJfQ==",
  sl.annotateFunction(function (_k, _m, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _k, _m, _f_2",
    ); /* Statements */
    return _recurrenceTable_3(
      sl.annotateFunction(function (_a, _n) {
        /* Statements */
        return _plusSign_2(
          _at_2(_a, _hyphenMinus_2(_n, 1n)),
          _f_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), _n),
        );
      }, ["a", "n"]),
      [_k],
      _m,
    );
  }, ["k", "m", "f/2"]),
], [
  ["rowlandsSequence"],
  ["k", "m"],
  "eyA6ayA6bSB8CgkJcm93bGFuZHNTZXF1ZW5jZShrLCBtLCBnY2QvMikKCX0=",
  sl.annotateFunction(function (_k, _m) {
    /* Statements */
    return _rowlandsSequence_3(_k, _m, _gcd_2);
  }, ["k", "m"]),
], [
  ["schroderNumber"],
  ["k"],
  "eyA6ayB8CgkJay5zY2hyb2RlclNlcXVlbmNlLmxhc3QKCX0=",
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _last_1(_schroderSequence_1(_k));
  }, ["k"]),
], [
  ["schroderSequence"],
  ["k"],
  "eyA6ayB8CgkJbGV0IHMgPSBbMUwsIDJMXTsKCQkyTC50b0RvKGsgLSAxTCkgeyA6biB8CgkJCWxldCBhID0gKCg2TCAqIG4pIC0gM0wpIC8gKG4gKyAxTCk7CgkJCWxldCBiID0gKG4gLSAyTCkgLyAobiArIDFMKTsKCQkJbGV0IGMgPSAoYSAqIHNbbl0pIC0gKGIgKiBzW24gLSAxXSk7CgkJCXMuYWRkIShJbnRlZ2VyKGMpKQoJCX07CgkJcwoJfQ==",
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _s = [1n, 2n];
    _toDo_3(
      2n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _a = _solidus_2(
          _hyphenMinus_2(_asterisk_2(6n, _n), 3n),
          _plusSign_2(_n, 1n),
        );
        let _b = _solidus_2(_hyphenMinus_2(_n, 2n), _plusSign_2(_n, 1n));
        let _c = _hyphenMinus_2(
          _asterisk_2(_a, _at_2(_s, _n)),
          _asterisk_2(_b, _at_2(_s, _hyphenMinus_2(_n, 1n))),
        );
        return _addInPlace_2(_s, _Integer_1(_c));
      }, ["n"]),
    );
    return _s;
  }, ["k"]),
], [
  ["seidelEntringerArnoldTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYuZW50cmluZ2VyVHJpYW5nbGU7CgkJMkwudG9CeURvKHNlbGYsIDJMKSB7IDppIHwKCQkJYW5zd2VyW2ldLnJldmVyc2UhCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _entringerTriangle_1(_self);
    _toByDo_4(
      2n,
      _self,
      2n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _reverseInPlace_1(_at_2(_answer, _i));
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["seidelTriangle"],
  ["m"],
  "eyA6bSB8CgkJbGV0IHQvMiA9IHsgOm4gOmsgfAoJCQkoCgkJCQluID0gMUwgJiB7CgkJCQkJayA9IDFMCgkJCQl9CgkJCSkuaWYgewoJCQkJMUwKCQkJfSB7CgkJCQkoCgkJCQkJMUwgPD0gayAmIHsKCQkJCQkJayA8PSAoKG4gKyAxTCkgLy8gMkwpCgkJCQkJfQoJCQkJKS5pZiB7CgkJCQkJbi5pc0V2ZW4uaWYgewoJCQkJCQlSYW5nZShrLCBtKS5zdW0geyA6aSB8CgkJCQkJCQl0KG4gLSAxTCwgaSkKCQkJCQkJfQoJCQkJCX0gewoJCQkJCQlSYW5nZSgxTCwgaykuc3VtIHsgOmkgfAoJCQkJCQkJdChuIC0gMUwsIGkpCgkJCQkJCX0KCQkJCQl9CgkJCQl9IHsKCQkJCQkwTAoJCQkJfQoJCQl9CgkJfS5tZW1vaXplKHRydWUpOwoJCTFMLnRvQ29sbGVjdChtKSB7IDpuIHwKCQkJMUwudG9Db2xsZWN0KChuICsgMUwpIC8vIDJMKSB7IDprIHwKCQkJCXQobiwgaykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _t_2 = _memoize_2(
      sl.annotateFunction(function (_n, _k) {
        /* Statements */
        return _if_3(
          _ampersand_2(
            _equalsSign_2(_n, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_k, 1n);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _lessThanSignEqualsSign_2(1n, _k),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSignEqualsSign_2(
                    _k,
                    _solidusSolidus_2(_plusSign_2(_n, 1n), 2n),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isEven_1(_n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _sum_2(
                      _Range_2(_k, _m),
                      sl.annotateFunction(function (_i) {
                        /* Statements */
                        return _t_2(_hyphenMinus_2(_n, 1n), _i);
                      }, ["i"]),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _sum_2(
                      _Range_2(1n, _k),
                      sl.annotateFunction(function (_i) {
                        /* Statements */
                        return _t_2(_hyphenMinus_2(_n, 1n), _i);
                      }, ["i"]),
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
            );
          }, []),
        );
      }, ["n", "k"]),
      true,
    );
    sl.splArityCheck(_t_2, 2, "Initializer: _t_2");
    return _toCollect_3(
      1n,
      _m,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _toCollect_3(
          1n,
          _solidusSolidus_2(_plusSign_2(_n, 1n), 2n),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _t_2(_n, _k);
          }, ["k"]),
        );
      }, ["n"]),
    );
  }, ["m"]),
], [
  ["selfCountingNumber"],
  ["n"],
  "eyA6biB8CgkJKDAuNSArICgyTCAqIG4pLnNxcnQpLmZsb29yCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _floor_1(_plusSign_2(0.5, _sqrt_1(_asterisk_2(2n, _n))));
  }, ["n"]),
], [
  ["selfCountingSequence"],
  ["k"],
  "eyA6ayB8CgkJMUwudG9Db2xsZWN0KGssIHNlbGZDb3VudGluZ051bWJlci8xKQoJfQ==",
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _toCollect_3(1n, _k, _selfCountingNumber_1);
  }, ["k"]),
], [
  ["somosSequence"],
  ["k", "m"],
  "eyA6ayA6bSB8CgkJbGV0IGEgPSBMaXN0KG0sIG5pbCk7CgkJMEwudG9EbyhtIC0gMUwpIHsgOm4gfAoJCQlhW24gKyAxTF0gOj0gKG4gPCBrKS5pZiB7CgkJCQkxTAoJCQl9IHsKCQkJCTFMLnRvKChrIC8gMkwpLmZsb29yKS5zdW0geyA6aiB8CgkJCQkJYVtuIC0gaiArIDFMXSAqIGFbbiAtIChrIC0gaikgKyAxTF0KCQkJCX0gLyBhW24gLSBrICsgMUxdCgkJCX0KCQl9OwoJCWEKCX0=",
  sl.annotateFunction(function (_k, _m) {
    /* Statements */
    let _a = _List_2(_m, null);
    _toDo_3(
      0n,
      _hyphenMinus_2(_m, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _plusSign_2(_n, 1n),
          _if_3(
            _lessThanSign_2(_n, _k),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidus_2(
                _sum_2(
                  _to_2(1n, _floor_1(_solidus_2(_k, 2n))),
                  sl.annotateFunction(function (_j) {
                    /* Statements */
                    return _asterisk_2(
                      _at_2(_a, _plusSign_2(_hyphenMinus_2(_n, _j), 1n)),
                      _at_2(
                        _a,
                        _plusSign_2(
                          _hyphenMinus_2(_n, _hyphenMinus_2(_k, _j)),
                          1n,
                        ),
                      ),
                    );
                  }, ["j"]),
                ),
                _at_2(_a, _plusSign_2(_hyphenMinus_2(_n, _k), 1n)),
              );
            }, []),
          ),
        );
      }, ["n"]),
    );
    return _a;
  }, ["k", "m"]),
], [
  ["sortingNumber"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuLmxvZygyKS5jZWlsaW5nOwoJCShuICogbSkgLSAoMiBeIG0pICsgMQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _ceiling_1(_log_2(_n, 2n));
    return _plusSign_2(
      _hyphenMinus_2(_asterisk_2(_n, _m), _circumflexAccent_2(2n, _m)),
      1n,
    );
  }, ["n"]),
], [
  ["stanleySequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBuID0gMDsKCQl7IGFuc3dlci5zaXplIDwgc2VsZiB9LndoaWxlVHJ1ZSB7CgkJCShuLmRpZ2l0Q291bnQoMywgMikgPSAwKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEobikKCQkJfTsKCQkJbiA6PSBuICsgMQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _n = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_digitCount_3(_n, 3n, 2n), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _n);
          }, []),
        );
        return _n = _plusSign_2(_n, 1n);
      }, []),
    );
    return _answer;
  }, ["self"]),
], [
  ["sternBrocotNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYvMSA9IHsgOm4gfAoJCQkobiA8IDJMKS5pZiB7CgkJCQluCgkJCX0gewoJCQkJbi5pc0V2ZW4uaWYgewoJCQkJCWYobiAvLyAyTCkKCQkJCX0gewoJCQkJCWxldCBtID0gKG4gLSAxTCkgLy8gMkw7CgkJCQkJZihtKSArIGYobSArIDFMKQoJCQkJfQoJCQl9CgkJfS5tZW1vaXplKHRydWUpOwoJCWYoc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isEven_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return _f_1(_solidusSolidus_2(_n, 2n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _m = _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n);
                return _plusSign_2(_f_1(_m), _f_1(_plusSign_2(_m, 1n)));
              }, []),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_self);
  }, ["self"]),
], [
  ["sternBrocotSequence"],
  ["n"],
  "eyA6biB8CgkJbGV0IGFuc3dlciA9IFswIDEgMV07CgkJbGV0IGluZGV4ID0gMzsKCQl7CgkJCWFuc3dlci5zaXplIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IGMgPSBhbnN3ZXJbaW5kZXhdOwoJCQlhbnN3ZXIuYWRkIShjICsgYW5zd2VyW2luZGV4IC0gMV0pOwoJCQlhbnN3ZXIuYWRkIShjKTsKCQkJaW5kZXggOj0gaW5kZXggKyAxCgkJfTsKCQkoYW5zd2VyLnNpemUgPiBuKS5pZlRydWUgewoJCQlhbnN3ZXIucmVtb3ZlTGFzdCEoYW5zd2VyLnNpemUgLSBuKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [0n, 1n, 1n];
    let _index = 3n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _at_2(_answer, _index);
        _addInPlace_2(
          _answer,
          _plusSign_2(_c, _at_2(_answer, _hyphenMinus_2(_index, 1n))),
        );
        _addInPlace_2(_answer, _c);
        return _index = _plusSign_2(_index, 1n);
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_size_1(_answer), _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _removeLastInPlace_2(
          _answer,
          _hyphenMinus_2(_size_1(_answer), _n),
        );
      }, []),
    );
    return _answer;
  }, ["n"]),
], [
  ["sternsDiatomicArray"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKGsgPSAnQycpLmlmIHsKCQkJbGV0IGEgPSBuLnN0ZXJuc0RpYXRvbWljQXJyYXkoJ0InKTsKCQkJYS5kbyB7IDpyIHwKCQkJCXIucmVtb3ZlTGFzdCEKCQkJfTsKCQkJYQoJCX0gewoJCQlsZXQgaSA9IGsuY2FzZU9mKAoJCQkJWwoJCQkJCSdBJyAtPiB7IFsxTCAxTF0gfSwKCQkJCQknQicgLT4geyBbMUwgMExdIH0sCgkJCQkJJ0QnIC0+IHsgWzBMIDFMXSB9CgkJCQldCgkJCSk7CgkJCXsgOnggfAoJCQkJeC5yaWZmbGUoCgkJCQkJeC5wYXJ0aXRpb24oMiwgMSkKCQkJCQkuY29sbGVjdChzdW0vMSkKCQkJCSkKCQkJfS5uZXN0TGlzdChpLCBuIC0gMSkKCQl9Cgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_k, "C"),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _sternsDiatomicArray_2(_n, "B");
        _do_2(
          _a,
          sl.annotateFunction(function (_r) {
            /* Statements */
            return _removeLastInPlace_1(_r);
          }, ["r"]),
        );
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = _caseOf_2(_k, [
          _hyphenMinusGreaterThanSign_2(
            "A",
            sl.annotateFunction(function () {
              /* Statements */
              return [1n, 1n];
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "B",
            sl.annotateFunction(function () {
              /* Statements */
              return [1n, 0n];
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "D",
            sl.annotateFunction(function () {
              /* Statements */
              return [0n, 1n];
            }, []),
          ),
        ]);
        return _nestList_3(
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _riffle_2(_x, _collect_2(_partition_3(_x, 2n, 1n), _sum_1));
          }, ["x"]),
          _i,
          _hyphenMinus_2(_n, 1n),
        );
      }, []),
    );
  }, ["n", "k"]),
], [
  ["sternsDiatomicArray"],
  ["n"],
  "eyA6biB8CgkJbi5zdGVybnNEaWF0b21pY0FycmF5KCdBJykKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sternsDiatomicArray_2(_n, "A");
  }, ["n"]),
], [
  ["sylvestersSequence"],
  ["n"],
  "eyA6biB8CgkJeyA6eCB8CgkJCSh4IF4gMkwpIC0geCArIDFMCgkJfS5uZXN0TGlzdCgyTCwgbiAtIDFMKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _nestList_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _plusSign_2(_hyphenMinus_2(_circumflexAccent_2(_x, 2n), _x), 1n);
      }, ["x"]),
      2n,
      _hyphenMinus_2(_n, 1n),
    );
  }, ["n"]),
], [
  ["szekeresSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwudG9Db2xsZWN0KHNlbGYgLSAxTCkgeyA6biB8CgkJCWZyb21EaWdpdHMoaW50ZWdlckRpZ2l0cyhuLCAyTCksIDNMKSArIDFMCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _plusSign_2(_fromDigits_2(_integerDigits_2(_n, 2n), 3n), 1n);
      }, ["n"]),
    );
  }, ["self"]),
], [
  ["thueMorse"],
  ["index"],
  "eyA6aW5kZXggfAoJCWluZGV4LmRpZ2l0Q291bnQoMkwsIDFMKSAlIDJMCgl9",
  sl.annotateFunction(function (_index) {
    /* Statements */
    return _percentSign_2(_digitCount_3(_index, 2n, 1n), 2n);
  }, ["index"]),
], [
  ["thueMorseSequence"],
  ["k"],
  "eyA6ayB8CgkJKGsgPD0gMEwpLmlmIHsKCQkJW10KCQl9IHsKCQkJbGV0IGFuc3dlciA9IExpc3QoaywgbmlsKTsKCQkJbGV0IGkgPSAyTDsKCQkJbGV0IGlNYXggPSAxTDsKCQkJYW5zd2VyWzFMXSA6PSAwTDsKCQkJewoJCQkJaSA8PSBrCgkJCX0ud2hpbGVUcnVlIHsKCQkJCXsKCQkJCQlpIDw9IGsgJiB7CgkJCQkJCWkgPD0gKDJMICogaU1heCkKCQkJCQl9CgkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJYW5zd2VyW2ldIDo9IDFMIC0gYW5zd2VyW2kgLSBpTWF4XTsKCQkJCQlpIDo9IGkgKyAxTAoJCQkJfTsKCQkJCWlNYXggOj0gaU1heCAqIDJMCgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_k, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _List_2(_k, null);
        let _i = 2n;
        let _iMax = 1n;
        _putInPlace_3(_answer, 1n, 0n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_i, _k);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSignEqualsSign_2(_i, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSignEqualsSign_2(
                      _i,
                      _asterisk_2(2n, _iMax),
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(
                  _answer,
                  _i,
                  _hyphenMinus_2(1n, _at_2(_answer, _hyphenMinus_2(_i, _iMax))),
                );
                return _i = _plusSign_2(_i, 1n);
              }, []),
            );
            return _iMax = _asterisk_2(_iMax, 2n);
          }, []),
        );
        return _answer;
      }, []),
    );
  }, ["k"]),
], [
  ["toothpickSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEvMSA9IHsgOm4gfAoJCQkobiA9IDBMKS5pZiB7CgkJCQkwTAoJCQl9IHsKCQkJCWxldCBtID0gMkwgXiAobi5pbnRlZ2VyRGlnaXRzKDJMKS5zaXplIC0gMUwpOwoJCQkJbGV0IGsgPSAoMkwgKiAobSBeIDJMKSArIDFMKSAvLyAzTDsKCQkJCShuID0gbSkuaWYgewoJCQkJCWsKCQkJCX0gewoJCQkJCWsgKyAoMkwgKiBhKG4gLSBtKSkgKyBhKG4gLSBtICsgMUwpIC0gMUwKCQkJCX0KCQkJfQoJCX0ubWVtb2l6ZSh0cnVlKTsKCQkwTC50b0NvbGxlY3Qoc2VsZiAtIDFMLCBhLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a_1 = _memoize_2(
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
            let _m = _circumflexAccent_2(
              2n,
              _hyphenMinus_2(_size_1(_integerDigits_2(_n, 2n)), 1n),
            );
            let _k = _solidusSolidus_2(
              _plusSign_2(_asterisk_2(2n, _circumflexAccent_2(_m, 2n)), 1n),
              3n,
            );
            return _if_3(
              _equalsSign_2(_n, _m),
              sl.annotateFunction(function () {
                /* Statements */
                return _k;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(
                  _plusSign_2(
                    _plusSign_2(
                      _k,
                      _asterisk_2(2n, _a_1(_hyphenMinus_2(_n, _m))),
                    ),
                    _a_1(_plusSign_2(_hyphenMinus_2(_n, _m), 1n)),
                  ),
                  1n,
                );
              }, []),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_a_1, 1, "Initializer: _a_1");
    return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _a_1);
  }, ["self"]),
], [
  ["ulamSequence"],
  ["self", "initialTerms"],
  "eyA6c2VsZiA6aW5pdGlhbFRlcm1zIHwKCQlsZXQgaXNVbGFtID0geyA6biA6aCA6dSA6ciB8CgkJCShoID0gMikuaWYgewoJCQkJZmFsc2UKCQkJfSB7CgkJCQlsZXQgaHUgPSB1WzFdOwoJCQkJbGV0IGhyID0gclsxXTsKCQkJCShociA8PSBodSkuaWYgewoJCQkJCWggPSAxCgkJCQl9IHsKCQkJCQkoaHIgKyBodSA+IG4pLmlmIHsKCQkJCQkJci5yZW1vdmVGaXJzdCEKCQkJCQl9IHsKCQkJCQkJKGhyICsgaHUgPCBuKS5pZiB7CgkJCQkJCQl1LnJlbW92ZUZpcnN0IQoJCQkJCQl9IHsKCQkJCQkJCWggOj0gaCArIDE7CgkJCQkJCQlyLnJlbW92ZUZpcnN0ITsKCQkJCQkJCXUucmVtb3ZlRmlyc3QhCgkJCQkJCX0KCQkJCQl9OwoJCQkJCWlzVWxhbShuLCBoLCB1LCByKQoJCQkJfQoJCQl9CgkJfTsKCQlsZXQgdSA9IGluaXRpYWxUZXJtczsKCQlsZXQgciA9IGluaXRpYWxUZXJtcy5yZXZlcnNlOwoJCWxldCBuID0gMjsKCQl7CgkJCXUuc2l6ZSA8IHNlbGYKCQl9LndoaWxlVHJ1ZSB7CgkJCW4gOj0gbiArIDE7CgkJCWlzVWxhbShuLCAwLCB1LmNvcHksIHIuY29weSkuaWZUcnVlIHsKCQkJCXUuYWRkTGFzdCEobik7CgkJCQlyLmFkZEZpcnN0IShuKQoJCQl9CgkJfTsKCQl1Cgl9",
  sl.annotateFunction(function (_self, _initialTerms) {
    /* Statements */
    let _isUlam_4 = sl.annotateFunction(function (_n, _h, _u, _r) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_h, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return false;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _hu = _at_2(_u, 1n);
          let _hr = _at_2(_r, 1n);
          return _if_3(
            _lessThanSignEqualsSign_2(_hr, _hu),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_h, 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              _if_3(
                _greaterThanSign_2(_plusSign_2(_hr, _hu), _n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _removeFirstInPlace_1(_r);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _if_3(
                    _lessThanSign_2(_plusSign_2(_hr, _hu), _n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _removeFirstInPlace_1(_u);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _h = _plusSign_2(_h, 1n);
                      _removeFirstInPlace_1(_r);
                      return _removeFirstInPlace_1(_u);
                    }, []),
                  );
                }, []),
              );
              return _isUlam_4(_n, _h, _u, _r);
            }, []),
          );
        }, []),
      );
    }, ["n", "h", "u", "r"]);
    sl.splArityCheck(_isUlam_4, 4, "Initializer: _isUlam_4");
    let _u = _initialTerms;
    let _r = _reverse_1(_initialTerms);
    let _n = 2n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_u), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _plusSign_2(_n, 1n);
        return _ifTrue_2(
          _isUlam_4(_n, 0n, _copy_1(_u), _copy_1(_r)),
          sl.annotateFunction(function () {
            /* Statements */
            _addLastInPlace_2(_u, _n);
            return _addFirstInPlace_2(_r, _n);
          }, []),
        );
      }, []),
    );
    return _u;
  }, ["self", "initialTerms"]),
], [
  ["ulamSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bGFtU2VxdWVuY2UoWzEsIDJdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ulamSequence_2(_self, [1n, 2n]);
  }, ["self"]),
], [
  ["ulamSequenceUpTo"],
  ["n"],
  "eyA6biB8CgkJbGV0IHYgPSBMaXN0KG4sIDApOwoJCWxldCB1ID0gW107CgkJdlsxXSA6PSB2WzJdIDo9IDE7CgkJMS50b0RvKG4pIHsgOmkgfAoJCQkodltpXSA9IDEpLmlmVHJ1ZSB7CgkJCQlsZXQgaiA9IDE7CgkJCQlsZXQgayA9IHUuc2l6ZTsKCQkJCWxldCBtID0gbmlsOwoJCQkJewoJCQkJCWogPD0gayAmIHsKCQkJCQkJbSA6PSBpICsgdVtqXTsKCQkJCQkJbSA8PSBuCgkJCQkJfQoJCQkJfS53aGlsZVRydWUgewoJCQkJCXZbbV0gOj0gdlttXSArIDE7CgkJCQkJaiA6PSBqICsgMQoJCQkJfTsKCQkJCXUuYWRkIShpKQoJCQl9CgkJfTsKCQl1Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _v = _List_2(_n, 0n);
    let _u = [];
    _putInPlace_3(_v, 1n, _putInPlace_3(_v, 2n, 1n));
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_at_2(_v, _i), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _j = 1n;
            let _k = _size_1(_u);
            let _m = null;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSignEqualsSign_2(_j, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _m = _plusSign_2(_i, _at_2(_u, _j));
                    return _lessThanSignEqualsSign_2(_m, _n);
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_v, _m, _plusSign_2(_at_2(_v, _m), 1n));
                return _j = _plusSign_2(_j, 1n);
              }, []),
            );
            return _addInPlace_2(_u, _i);
          }, []),
        );
      }, ["i"]),
    );
    return _u;
  }, ["n"]),
], [
  ["vanDerCorputNumber"],
  ["n", "base"],
  "eyA6biA6YmFzZSB8CgkJbGV0IHAgPSAwTDsKCQlsZXQgcSA9IDFMOwoJCWxldCBubiA9IG47CgkJewoJCQlubiA9IDBMCgkJfS53aGlsZUZhbHNlIHsKCQkJcCA6PSAocCAqIGJhc2UpICsgKG5uICUgYmFzZSk7CgkJCXEgOj0gcSAqIGJhc2U7CgkJCW5uIDo9IG5uIC8vIGJhc2UKCQl9OwoJCUZyYWN0aW9uKHAsIHEpCgl9",
  sl.annotateFunction(function (_n, _base) {
    /* Statements */
    let _p = 0n;
    let _q = 1n;
    let _nn = _n;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_nn, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _p = _plusSign_2(_asterisk_2(_p, _base), _percentSign_2(_nn, _base));
        _q = _asterisk_2(_q, _base);
        return _nn = _solidusSolidus_2(_nn, _base);
      }, []),
    );
    return _Fraction_2(_p, _q);
  }, ["n", "base"]),
], [
  ["vanDerLaanSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYWRvdmFuU2VxdWVuY2UoWzFMIDBMIDFMXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _padovanSequence_2(_self, [1n, 0n, 1n]);
  }, ["self"]),
], [
  ["vanEckSequence"],
  ["n", "l"],
  "eyA6biA6bCB8CgkJbGV0IGEgPSBsLmNvcHk7CgkJMkwudG9EbyhuIC0gMUwpIHsgOmkgfAoJCQlsZXQgayA9IFJhbmdlKDFMLCBpIC0gMUwpLmZpbmRMYXN0IHsgOm0gfAoJCQkJYVtpXSA9IGFbbV0KCQkJfTsKCQkJYS5hZGQhKAoJCQkJKGsgPSAwTCkuaWYgeyAwTCB9IHsgaSAtIGsgfQoJCQkpCgkJfTsKCQlhCgl9",
  sl.annotateFunction(function (_n, _l) {
    /* Statements */
    let _a = _copy_1(_l);
    _toDo_3(
      2n,
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _k = _findLast_2(
          _Range_2(1n, _hyphenMinus_2(_i, 1n)),
          sl.annotateFunction(function (_m) {
            /* Statements */
            return _equalsSign_2(_at_2(_a, _i), _at_2(_a, _m));
          }, ["m"]),
        );
        return _addInPlace_2(
          _a,
          _if_3(
            _equalsSign_2(_k, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(_i, _k);
            }, []),
          ),
        );
      }, ["i"]),
    );
    return _a;
  }, ["n", "l"]),
], [
  ["vanEckSequence"],
  ["n"],
  "eyA6biB8CgkJbi52YW5FY2tTZXF1ZW5jZShbMEwgMExdKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _vanEckSequence_2(_n, [0n, 0n]);
  }, ["n"]),
], [
  ["yellowstonePermutation"],
  ["n"],
  "eyA6biB8CgkJbGV0IGwgPSBbMUwgMkwgM0xdOwoJCWxldCBpID0gM0w7CgkJewoJCQlpIDwgbgoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IGsgPSA0TDsKCQkJewoJCQkJZ2NkKGxbaSAtIDFMXSwgaykgPSAxTCB8IHsKCQkJCQlnY2QobFtpXSwgaykgPiAxTCB8IHsKCQkJCQkJbC5pbmNsdWRlcyhrKQoJCQkJCX0KCQkJCX0KCQkJfS53aGlsZVRydWUgewoJCQkJayA6PSBrICsgMUwKCQkJfTsKCQkJbC5hZGQhKGspOwoJCQlpIDo9IGkgKyAxTAoJCX07CgkJbAoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _l = [1n, 2n, 3n];
    let _i = 3n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = 4n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _equalsSign_2(_gcd_2(_at_2(_l, _hyphenMinus_2(_i, 1n)), _k), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _verticalLine_2(
                  _greaterThanSign_2(_gcd_2(_at_2(_l, _i), _k), 1n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _includes_2(_l, _k);
                  }, []),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _k = _plusSign_2(_k, 1n);
          }, []),
        );
        _addInPlace_2(_l, _k);
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _l;
  }, ["n"]),
]]);
_declareMethodList_3(["List"], "IntegerSequence", [[
  ["decimalSelvageNumber"],
  ["z", "d"],
  "eyA6eiA6ZCB8CgkJbGV0IG4wID0gM0w7CgkJbGV0IGEgPSBMaXN0KGQsIDBMKTsKCQlhWzFdIDo9IHpbMV07CgkJYVsyXSA6PSB6WzJdOwoJCWFbM10gOj0gelszXTsKCQkobjAgKyAxTCkudG9EbyhkKSB7IDpuIHwKCQkJYVtuXSA6PSAoCgkJCQkxMEwgKiBuICogMUwudG8obikuc3VtIHsgOmsgfAoJCQkJCWFba10gLyAoMTBMIF4gaykKCQkJCX0KCQkJKS5mbG9vciAlIDEwTAoJCX07CgkJYQoJfQ==",
  sl.annotateFunction(function (_z, _d) {
    /* Statements */
    let _n0 = 3n;
    let _a = _List_2(_d, 0n);
    _putInPlace_3(_a, 1n, _at_2(_z, 1n));
    _putInPlace_3(_a, 2n, _at_2(_z, 2n));
    _putInPlace_3(_a, 3n, _at_2(_z, 3n));
    _toDo_3(
      _plusSign_2(_n0, 1n),
      _d,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _n,
          _percentSign_2(
            _floor_1(
              _asterisk_2(
                _asterisk_2(10n, _n),
                _sum_2(
                  _to_2(1n, _n),
                  sl.annotateFunction(function (_k) {
                    /* Statements */
                    return _solidus_2(
                      _at_2(_a, _k),
                      _circumflexAccent_2(10n, _k),
                    );
                  }, ["k"]),
                ),
              ),
            ),
            10n,
          ),
        );
      }, ["n"]),
    );
    return _a;
  }, ["z", "d"]),
], [
  ["haltonSequence"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJc2VsZi5jb2xsZWN0IHsgOmIgfAoJCQkxTC50byhrKS52YW5EZXJDb3JwdXROdW1iZXIoYikKCQl9LnRyYW5zcG9zZQoJfQ==",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _transpose_1(_collect_2(
      _self,
      sl.annotateFunction(function (_b) {
        /* Statements */
        return _vanDerCorputNumber_2(_to_2(1n, _k), _b);
      }, ["b"]),
    ));
  }, ["self", "k"]),
], [
  ["integerSequenceCompress"],
  ["a"],
  "eyA6YSB8CgkJbGV0IGIgPSBhLmRlbGV0ZUR1cGxpY2F0ZXMoPT0pLnNvcnQhOwoJCWxldCBrID0gYi5zaXplOwoJCWxldCBsID0gYi5taW47CgkJbGV0IG0gPSBNYXAoCgkJCVsKCQkJCWIsCgkJCQlbbCAuLiBsICsgayAtIDFMXQoJCQldLnRyYW5zcG9zZQoJCSk7CgkJYS5jb2xsZWN0IHsgOmkgfAoJCQltLmF0KGkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _b = _sortInPlace_1(_deleteDuplicates_2(_a, _equalsSignEqualsSign_2));
    let _k = _size_1(_b);
    let _l = _min_1(_b);
    let _m = _Map_1(
      _transpose_1([
        _b,
        _listRange_2(_l, _hyphenMinus_2(_plusSign_2(_l, _k), 1n)),
      ]),
    );
    return _collect_2(
      _a,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _at_2(_m, _i);
      }, ["i"]),
    );
  }, ["a"]),
], [
  ["integerSequenceNormalize"],
  ["a"],
  "eyA6YSB8CgkJbGV0IGIgPSBhLmRlbGV0ZUR1cGxpY2F0ZXMoPT0pOwoJCWEuY29sbGVjdCB7IDppIHwKCQkJYi5pbmRleE9mKGkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _b = _deleteDuplicates_2(_a, _equalsSignEqualsSign_2);
    return _collect_2(
      _a,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _indexOf_2(_b, _i);
      }, ["i"]),
    );
  }, ["a"]),
], [
  ["kroneckerSequence"],
  ["alpha", "n", "k0"],
  "eyA6YWxwaGEgOm4gOmswIHwKCQlhbHBoYS5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmtyb25lY2tlclNlcXVlbmNlKG4sIGswKQoJCX0udHJhbnNwb3NlCgl9",
  sl.annotateFunction(function (_alpha, _n, _k0) {
    /* Statements */
    return _transpose_1(
      _collect_2(
        _alpha,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _kroneckerSequence_3(_each, _n, _k0);
        }, ["each"]),
      ),
    );
  }, ["alpha", "n", "k0"]),
], [
  ["kroneckerSequence"],
  ["alpha", "n"],
  "eyA6YWxwaGEgOm4gfAoJCWFscGhhLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2gua3JvbmVja2VyU2VxdWVuY2UobikKCQl9LnRyYW5zcG9zZQoJfQ==",
  sl.annotateFunction(function (_alpha, _n) {
    /* Statements */
    return _transpose_1(
      _collect_2(
        _alpha,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _kroneckerSequence_2(_each, _n);
        }, ["each"]),
      ),
    );
  }, ["alpha", "n"]),
], [
  ["locallyCatenativeSequence"],
  ["w", "i", "n", "fList"],
  "eyA6dyA6aSA6biA6Zkxpc3QgfAoJCWxldCB1ID0gdy5jb3B5OwoJCWxldCBrID0gaS5zaXplOwoJCW4udGltZXNSZXBlYXQgewoJCQlsZXQgaiA9IHUuc2l6ZTsKCQkJdS5hZGQhKAoJCQkJMS50b0NvbGxlY3QoaykgeyA6bSB8CgkJCQkJbGV0IGYvMSA9IGZMaXN0W21dOwoJCQkJCWYodVtqIC0gaVttXSArIDFdKQoJCQkJfS5jYXRlbmF0ZQoJCQkpCgkJfTsKCQl1Cgl9",
  sl.annotateFunction(function (_w, _i, _n, _fList) {
    /* Statements */
    let _u = _copy_1(_w);
    let _k = _size_1(_i);
    _timesRepeat_2(
      _n,
      sl.annotateFunction(function () {
        /* Statements */
        let _j = _size_1(_u);
        return _addInPlace_2(
          _u,
          _catenate_1(_toCollect_3(
            1n,
            _k,
            sl.annotateFunction(function (_m) {
              /* Statements */
              let _f_1 = _at_2(_fList, _m);
              sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
              return _f_1(
                _at_2(_u, _plusSign_2(_hyphenMinus_2(_j, _at_2(_i, _m)), 1n)),
              );
            }, ["m"]),
          )),
        );
      }, []),
    );
    return _u;
  }, ["w", "i", "n", "fList"]),
], [
  ["locallyCatenativeSequence"],
  ["w", "i", "n"],
  "eyA6dyA6aSA6biB8CgkJbG9jYWxseUNhdGVuYXRpdmVTZXF1ZW5jZSh3LCBpLCBuLCBMaXN0KHcuc2l6ZSwgaWRlbnRpdHkvMSkpCgl9",
  sl.annotateFunction(function (_w, _i, _n) {
    /* Statements */
    return _locallyCatenativeSequence_4(
      _w,
      _i,
      _n,
      _List_2(_size_1(_w), _identity_1),
    );
  }, ["w", "i", "n"]),
], [
  ["stanleySequence"],
  ["s1", "m", "mmm"],
  "eyA6czEgOm0gOm1tbSB8CgkJLyogaHR0cHM6Ly9vZWlzLm9yZy9BMTg1MjU2ICovCgkJbGV0IHQxID0gczEuc2l6ZTsKCQlsZXQgczIgPSBMaXN0KHQxICsgbSwgczEpLmZsYXR0ZW47CgkJbGV0IGNodmVjID0gTGlzdChtbW0gKyAxLCAwKTsKCQlsZXQgc3dpID0gbmlsOwoJCTEudG9Ebyh0MSkgeyA6aSB8CgkJCWNodmVjW3MyW2ldICsgMV0gOj0gMQoJCX07CgkJKHQxICsgMSkudG9Ebyh0MSArIG0pIHsgOm4gfAoJCQkoczJbbiAtIDFdICsgMSkudG9Eb1dpdGhCcmVhayhtbW0pIHsgOmkgOmJyZWFrLzAgfAoJCQkJc3dpIDo9IC0xOwoJCQkJMS50b0RvV2l0aEJyZWFrKG4gLSAyKSB7IDpqIDpicmVhay8wIHwKCQkJCQlsZXQgcCA9IHMyW24gLSBqXTsKCQkJCQlsZXQgayA9IDIgKiBwIC0gaTsKCQkJCQkoayA8IDApLmlmVHJ1ZSB7CgkJCQkJCWJyZWFrKCkKCQkJCQl9OwoJCQkJCSgKCQkJCQkJayA8PSBtbW0gJiB7CgkJCQkJCQljaHZlY1trICsgMV0gPSAxCgkJCQkJCX0KCQkJCQkpLmlmVHJ1ZSB7CgkJCQkJCXN3aSA6PSAxOwoJCQkJCQlicmVhaygpCgkJCQkJfQoJCQkJfTsKCQkJCShzd2kgPSAtMSkuaWZUcnVlIHsKCQkJCQlzMltuXSA6PSBpOwoJCQkJCWNodmVjW2kgKyAxXSA6PSAxOwoJCQkJCWJyZWFrKCkKCQkJCX0KCQkJfTsKCQkJKHN3aSA9IDEpLmlmVHJ1ZSB7CgkJCQlzMS53YXJuaW5nKCdzdGFubGV5U2VxdWVuY2U6IG5vIHNvbHV0aW9uIGF0IG49JyArKyBuKQoJCQl9CgkJfTsKCQlzMi5maXJzdChtKQoJfQ==",
  sl.annotateFunction(function (_s1, _m, _mmm) {
    /* Statements */
    let _t1 = _size_1(_s1);
    let _s2 = _flatten_1(_List_2(_plusSign_2(_t1, _m), _s1));
    let _chvec = _List_2(_plusSign_2(_mmm, 1n), 0n);
    let _swi = null;
    _toDo_3(
      1n,
      _t1,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(_chvec, _plusSign_2(_at_2(_s2, _i), 1n), 1n);
      }, ["i"]),
    );
    _toDo_3(
      _plusSign_2(_t1, 1n),
      _plusSign_2(_t1, _m),
      sl.annotateFunction(function (_n) {
        /* Statements */
        _toDoWithBreak_3(
          _plusSign_2(_at_2(_s2, _hyphenMinus_2(_n, 1n)), 1n),
          _mmm,
          sl.annotateFunction(function (_i, _break_0) {
            sl.splArityCheck(
              _break_0,
              0,
              "Function definition: _i, _break_0",
            ); /* Statements */
            _swi = -1n;
            _toDoWithBreak_3(
              1n,
              _hyphenMinus_2(_n, 2n),
              sl.annotateFunction(function (_j, _break_0) {
                sl.splArityCheck(
                  _break_0,
                  0,
                  "Function definition: _j, _break_0",
                ); /* Statements */
                let _p = _at_2(_s2, _hyphenMinus_2(_n, _j));
                let _k = _hyphenMinus_2(_asterisk_2(2n, _p), _i);
                _ifTrue_2(
                  _lessThanSign_2(_k, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _break_0();
                  }, []),
                );
                return _ifTrue_2(
                  _ampersand_2(
                    _lessThanSignEqualsSign_2(_k, _mmm),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(
                        _at_2(_chvec, _plusSign_2(_k, 1n)),
                        1n,
                      );
                    }, []),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _swi = 1n;
                    return _break_0();
                  }, []),
                );
              }, ["j", "break/0"]),
            );
            return _ifTrue_2(
              _equalsSign_2(_swi, -1n),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_s2, _n, _i);
                _putInPlace_3(_chvec, _plusSign_2(_i, 1n), 1n);
                return _break_0();
              }, []),
            );
          }, ["i", "break/0"]),
        );
        return _ifTrue_2(
          _equalsSign_2(_swi, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _warning_2(
              _s1,
              _plusSignPlusSign_2("stanleySequence: no solution at n=", _n),
            );
          }, []),
        );
      }, ["n"]),
    );
    return _first_2(_s2, _m);
  }, ["s1", "m", "mmm"]),
], [
  ["stanleySequence"],
  ["s1", "m"],
  "eyA6czEgOm0gfAoJCXN0YW5sZXlTZXF1ZW5jZShzMSwgbSwgNDAwMCkKCX0=",
  sl.annotateFunction(function (_s1, _m) {
    /* Statements */
    return _stanleySequence_3(_s1, _m, 4000n);
  }, ["s1", "m"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "IntegerSequence", [[
  ["faurePermutation"],
  ["n"],
  "eyA6biB8CgkJKG4gPSAxTCkuaWYgewoJCQlbMExdCgkJfSB7CgkJCW4uaXNFdmVuLmlmIHsKCQkJCWxldCBhID0gMkwgKiAobiAvLyAyKS5mYXVyZVBlcm11dGF0aW9uOwoJCQkJbGV0IGIgPSBhICsgMUw7CgkJCQlhICsrIGIKCQkJfSB7CgkJCQlsZXQgYSA9IChuIC0gMUwpLmZhdXJlUGVybXV0YXRpb247CgkJCQlsZXQgYiA9IChuIC0gMUwpIC8vIDJMOwoJCQkJbGV0IGMgPSBhLmNvbGxlY3QgeyA6eCB8CgkJCQkJKHggPj0gYikuaWYgewoJCQkJCQl4ICsgMUwKCQkJCQl9IHsKCQkJCQkJeAoJCQkJCX0KCQkJCX07CgkJCQljLmZpcnN0KGIpICsrIFtiXSArKyBjLmxhc3QoYikKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isEven_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            let _a = _asterisk_2(
              2n,
              _faurePermutation_1(_solidusSolidus_2(_n, 2n)),
            );
            let _b = _plusSign_2(_a, 1n);
            return _plusSignPlusSign_2(_a, _b);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _a = _faurePermutation_1(_hyphenMinus_2(_n, 1n));
            let _b = _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n);
            let _c = _collect_2(
              _a,
              sl.annotateFunction(function (_x) {
                /* Statements */
                return _if_3(
                  _greaterThanSignEqualsSign_2(_x, _b),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(_x, 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _x;
                  }, []),
                );
              }, ["x"]),
            );
            return _plusSignPlusSign_2(
              _plusSignPlusSign_2(_first_2(_c, _b), [_b]),
              _last_2(_c, _b),
            );
          }, []),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["tagSystem"],
  ["m", "r", "i", "k"],
  "eyA6bSA6ciA6aSA6ayB8CgkJbGV0IHdvcmQgPSBpOwoJCWxldCBhbnN3ZXIgPSBbd29yZF07CgkJbGV0IHJ1bGVzID0gci5NYXA7CgkJbGV0IGogPSAyTDsKCQl7CgkJCXdvcmQuc2l6ZSA+PSBtICYgewoJCQkJaiA8PSBrCgkJCX0KCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBpbml0aWFsID0gd29yZC5maXJzdDsKCQkJbGV0IHN1ZmZpeCA9IHdvcmQuYWxsQnV0Rmlyc3QobSk7CgkJCXdvcmQgOj0gc3VmZml4ICsrIHJ1bGVzLmF0KGluaXRpYWwpOwoJCQlhbnN3ZXIuYWRkISh3b3JkKTsKCQkJaiA6PSBqICsgMUwKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_m, _r, _i, _k) {
    /* Statements */
    let _word = _i;
    let _answer = [_word];
    let _rules = _Map_1(_r);
    let _j = 2n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSignEqualsSign_2(_size_1(_word), _m),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_j, _k);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _initial = _first_1(_word);
        let _suffix = _allButFirst_2(_word, _m);
        _word = _plusSignPlusSign_2(_suffix, _at_2(_rules, _initial));
        _addInPlace_2(_answer, _word);
        return _j = _plusSign_2(_j, 1n);
      }, []),
    );
    return _answer;
  }, ["m", "r", "i", "k"]),
]]);
_declareMethodList_3(["Float", "Integer"], "IntegerSequence", [[
  ["signatureSequence"],
  ["theta", "n", "p", "q"],
  "eyA6dGhldGEgOm4gOnAgOnEgfAoJCXsgOmkgOmogfAoJCQlbaSArIChqICogdGhldGEpLCBpXQoJCX0udGFibGUoMUwudG8ocCksIDFMLnRvKHEpKQoJCS5jYXRlbmF0ZQoJCS5zb3J0T24hKGZpcnN0LzEpCgkJLmNvbGxlY3Qoc2Vjb25kLzEpCgkJLnRha2UobikKCX0=",
  sl.annotateFunction(function (_theta, _n, _p, _q) {
    /* Statements */
    return _take_2(
      _collect_2(
        _sortOnInPlace_2(
          _catenate_1(_table_3(
            sl.annotateFunction(function (_i, _j) {
              /* Statements */
              return [_plusSign_2(_i, _asterisk_2(_j, _theta)), _i];
            }, ["i", "j"]),
            _to_2(1n, _p),
            _to_2(1n, _q),
          )),
          _first_1,
        ),
        _second_1,
      ),
      _n,
    );
  }, ["theta", "n", "p", "q"]),
], [
  ["signatureSequence"],
  ["theta", "n"],
  "eyA6dGhldGEgOm4gfAoJCWxldCBtID0gbi5pc3FydCArIDFMOwoJCWxldCBzID0gW107CgkJbGV0IHogPSBzOwoJCXsKCQkJcyA6PSB7IDppIDpqIHwKCQkJCVtpLCBpICsgKGogKiB0aGV0YSldCgkJCX0udGFibGUoMUwudG8obSksIDFMLnRvKG0pKQoJCQkuY2F0ZW5hdGUKCQkJLnNvcnRPbiEoc2Vjb25kLzEpCgkJCS5jb2xsZWN0KGZpcnN0LzEpCgkJCS50YWtlKG4pOwoJCQlzICE9IHoKCQl9LndoaWxlVHJ1ZSB7CgkJCXogOj0gczsKCQkJbSA6PSAyTCAqIG0KCQl9OwoJCXMKCX0=",
  sl.annotateFunction(function (_theta, _n) {
    /* Statements */
    let _m = _plusSign_2(_isqrt_1(_n), 1n);
    let _s = [];
    let _z = _s;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _s = _take_2(
          _collect_2(
            _sortOnInPlace_2(
              _catenate_1(_table_3(
                sl.annotateFunction(function (_i, _j) {
                  /* Statements */
                  return [_i, _plusSign_2(_i, _asterisk_2(_j, _theta))];
                }, ["i", "j"]),
                _to_2(1n, _m),
                _to_2(1n, _m),
              )),
              _second_1,
            ),
            _first_1,
          ),
          _n,
        );
        return _exclamationMarkEqualsSign_2(_s, _z);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _z = _s;
        return _m = _asterisk_2(2n, _m);
      }, []),
    );
    return _s;
  }, ["theta", "n"]),
]]);
_declareMethodList_3(["List"], "IntegerSequence", [[
  ["isMarkovTriple"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcXVhcmUuc3VtID0gKDNMICogc2VsZi5wcm9kdWN0KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(
      _sum_1(_square_1(_self)),
      _asterisk_2(3n, _product_1(_self)),
    );
  }, ["self"]),
], [
  ["markovTripleNeighbours"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCB5LCB6XSA9IHNlbGY7CgkJWwoJCQlbeCwgeSwgel0ubmV4dE1hcmtvdlRyaXBsZSwKCQkJW3gsIHosIHldLm5leHRNYXJrb3ZUcmlwbGUsCgkJCVt6LCB5LCB4XS5uZXh0TWFya292VHJpcGxlCgkJXS5udWIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_self, 3n);
    let _x = _at_2(__SplVar4, 1n);
    let _y = _at_2(__SplVar4, 2n);
    let _z = _at_2(__SplVar4, 3n);
    return _nub_1([
      _nextMarkovTriple_1([_x, _y, _z]),
      _nextMarkovTriple_1([_x, _z, _y]),
      _nextMarkovTriple_1([_z, _y, _x]),
    ]);
  }, ["self"]),
], [
  ["nextMarkovTriple"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCB5LCB6XSA9IHNlbGY7CgkJW3gsIHksIDNMICogeCAqIHkgLSB6XS5zb3J0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_self, 3n);
    let _x = _at_2(__SplVar5, 1n);
    let _y = _at_2(__SplVar5, 2n);
    let _z = _at_2(__SplVar5, 3n);
    return _sort_1([
      _x,
      _y,
      _hyphenMinus_2(_asterisk_2(_asterisk_2(3n, _x), _y), _z),
    ]);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "IntegerSequence", [[
  ["isMarkovNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHUgPSAxMDBMLm1hcmtvdk51bWJlclNlcXVlbmNlOwoJCShzZWxmID4gdS5tYXgpLmlmIHsKCQkJc2VsZi51bmltcGxlbWVudGVkQ2FzZSgnaXNNYXJrb3ZOdW1iZXInKQoJCX0gewoJCQl1LmluY2x1ZGVzKHNlbGYpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _u = _markovNumberSequence_1(100n);
    return _if_3(
      _greaterThanSign_2(_self, _max_1(_u)),
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_self, "isMarkovNumber");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_u, _self);
      }, []),
    );
  }, ["self"]),
], [
  ["lagrangeNumber"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuLm1hcmtvdk51bWJlcjsKCQkoOS4wIC0gKDQuMCAvIG0uc3F1YXJlKSkuc3FydAoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _markovNumber_1(_n);
    return _sqrt_1(_hyphenMinus_2(9.0, _solidus_2(4.0, _square_1(_m))));
  }, ["n"]),
], [
  ["markovNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXJrb3ZOdW1iZXJTZXF1ZW5jZS5sYXN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(_markovNumberSequence_1(_self));
  }, ["self"]),
], [
  ["markovNumberGenerator"],
  ["k"],
  "eyA6ayB8CgkJbGV0IG0gPSBTb3J0ZWRMaXN0KFsxTF0pOwoJCWsudGltZXNSZXBlYXQgewoJCQkxTC50b0RvKG0uc2l6ZSkgeyA6aSB8CgkJCQkxTC50b0RvKGkpIHsgOmogfAoJCQkJCWxldCB4ID0gbVtpXTsKCQkJCQlsZXQgeSA9IG1bal07CgkJCQkJbGV0IGEgPSAoMy4wICogeCAqIHkgKyBzcXJ0KCgtNC4wICogKHggXiAyLjApKSAtICg0LjAgKiAoeSBeIDIuMCkpICsgKDkuMCAqICh4IF4gMi4wKSAqICh5IF4gMi4wKSkpKSAvIDIuMDsKCQkJCQlhLmlzSW50ZWdlclZhbHVlZE51bWJlci5pZlRydWUgewoJCQkJCQltLmFkZElmTm90UHJlc2VudCEoYS5MKQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJbS5jb2xsZWN0aW9uCgl9",
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _m = _SortedList_1([1n]);
    _timesRepeat_2(
      _k,
      sl.annotateFunction(function () {
        /* Statements */
        return _toDo_3(
          1n,
          _size_1(_m),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toDo_3(
              1n,
              _i,
              sl.annotateFunction(function (_j) {
                /* Statements */
                let _x = _at_2(_m, _i);
                let _y = _at_2(_m, _j);
                let _a = _solidus_2(
                  _plusSign_2(
                    _asterisk_2(_asterisk_2(3.0, _x), _y),
                    _sqrt_1(
                      _plusSign_2(
                        _hyphenMinus_2(
                          _asterisk_2(-4.0, _circumflexAccent_2(_x, 2.0)),
                          _asterisk_2(4.0, _circumflexAccent_2(_y, 2.0)),
                        ),
                        _asterisk_2(
                          _asterisk_2(9.0, _circumflexAccent_2(_x, 2.0)),
                          _circumflexAccent_2(_y, 2.0),
                        ),
                      ),
                    ),
                  ),
                  2.0,
                );
                return _ifTrue_2(
                  _isIntegerValuedNumber_1(_a),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addIfNotPresentInPlace_2(_m, _L_1(_a));
                  }, []),
                );
              }, ["j"]),
            );
          }, ["i"]),
        );
      }, []),
    );
    return _collection_1(_m);
  }, ["k"]),
], [
  ["markovNumberSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogaHR0cHM6Ly9vZWlzLm9yZy9BMDAyNTU5L2IwMDI1NTkudHh0ICovCgkJSW50ZWdlclsxLCAyLCA1LCAxMywgMjksIDM0LCA4OSwgMTY5LCAxOTQsIDIzMywgNDMzLCA2MTAsIDk4NSwgMTMyNSwgMTU5NywgMjg5NywgNDE4MSwgNTc0MSwgNjQ2NiwgNzU2MSwgOTA3NywgMTA5NDYsIDE0NzAxLCAyODY1NywgMzM0NjEsIDM3NjY2LCA0MzI2MSwgNTE2NDEsIDYyMjEwLCA3NTAyNSwgOTY1NTcsIDEzNTEzNywgMTk1MDI1LCAxOTY0MTgsIDI5NDY4NSwgNDI2Mzg5LCA0OTkzOTMsIDUxNDIyOSwgNjQ2MDE4LCA5MjU3NjUsIDExMzY2ODksIDEyNzg4MTgsIDEzNDYyNjksIDE0NDE4ODksIDE2ODYwNDksIDIwMTI2NzQsIDI0MjM1MjUsIDI5MjI1MDksIDMyNzY1MDksIDM1MjQ1NzgsIDQ0MDA0ODksIDY2MjUxMDksIDc0NTMzNzgsIDgzOTkzMjksIDkyMjc0NjUsIDk2NDcwMDksIDExNDg1MTU0LCAxMzc4MjY0OSwgMTY2MDk4MzcsIDE2OTY0NjUzLCAyMDAzMTE3MCwgMjE1MzE3NzgsIDI0MTU3ODE3LCAzODYxMzk2NSwgNDM0ODQ3MDEsIDQ4OTI4MTA1LCA2MzI0NTk4NiwgNzg0NDI2NDUsIDk0NDE4OTUzLCAxMTEyNDI0NjUsIDEzNzI5NTY3NywgMTQ0MDU5MTE3LCAxNjU1ODAxNDEsIDIwNTI3Mjk2MiwgMjI1MDU4NjgxLCAyNTMxOTEyNjYsIDI4NTAxODYxNywgMjk4MDQ1MzAxLCAzMjE1MzQ3ODEsIDM3NTk4MTM0NiwgNDMzNDk0NDM3LCA0NDc2MjYzMjEsIDUzNzE2OTU0MSwgNTc2Mjk4ODAxLCA2NDcwNzIwOTgsIDc4MDI5MTYzNywgOTQxMDM4NTY1LCA5ODEyNzc2MjEsIDExMzQ5MDMxNzAsIDEzMTE3MzgxMjEsIDE0MDU2OTUwNjEsIDE0NzU3MDYxNDYsIDE4NzMwMTI2ODEsIDIxNTEyMzk3NDYsIDI1NjEwNzcwMzcsIDI5NzEyMTUwNzMsIDMwNTcyNTA0ODEsIDM3Nzg4NDc5NDUsIDQ0MzQ3NjQyNjksIDQ4MDE0ODk5MzddLmZpcnN0KHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_2(
      _Integer_1([
        1n,
        2n,
        5n,
        13n,
        29n,
        34n,
        89n,
        169n,
        194n,
        233n,
        433n,
        610n,
        985n,
        1325n,
        1597n,
        2897n,
        4181n,
        5741n,
        6466n,
        7561n,
        9077n,
        10946n,
        14701n,
        28657n,
        33461n,
        37666n,
        43261n,
        51641n,
        62210n,
        75025n,
        96557n,
        135137n,
        195025n,
        196418n,
        294685n,
        426389n,
        499393n,
        514229n,
        646018n,
        925765n,
        1136689n,
        1278818n,
        1346269n,
        1441889n,
        1686049n,
        2012674n,
        2423525n,
        2922509n,
        3276509n,
        3524578n,
        4400489n,
        6625109n,
        7453378n,
        8399329n,
        9227465n,
        9647009n,
        11485154n,
        13782649n,
        16609837n,
        16964653n,
        20031170n,
        21531778n,
        24157817n,
        38613965n,
        43484701n,
        48928105n,
        63245986n,
        78442645n,
        94418953n,
        111242465n,
        137295677n,
        144059117n,
        165580141n,
        205272962n,
        225058681n,
        253191266n,
        285018617n,
        298045301n,
        321534781n,
        375981346n,
        433494437n,
        447626321n,
        537169541n,
        576298801n,
        647072098n,
        780291637n,
        941038565n,
        981277621n,
        1134903170n,
        1311738121n,
        1405695061n,
        1475706146n,
        1873012681n,
        2151239746n,
        2561077037n,
        2971215073n,
        3057250481n,
        3778847945n,
        4434764269n,
        4801489937n,
      ]),
      _self,
    );
  }, ["self"]),
], [
  ["markovNumberTree"],
  ["n"],
  "eyA6biB8CgkJbi51bmZvbGRUcmVlKAoJCQlbMUwgMUwgMUxdLAoJCQl7IDp0cmlwbGUgfAoJCQkJbGV0IGsgPSB0cmlwbGUuc3VtOwoJCQkJdHJpcGxlCgkJCQkubWFya292VHJpcGxlTmVpZ2hib3VycwoJCQkJLnNlbGVjdCB7IDplYWNoIHwKCQkJCQllYWNoLnN1bSA+IGsKCQkJCX0KCQkJfQoJCSkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _unfoldTree_3(
      _n,
      [1n, 1n, 1n],
      sl.annotateFunction(function (_triple) {
        /* Statements */
        let _k = _sum_1(_triple);
        return _select_2(
          _markovTripleNeighbours_1(_triple),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _greaterThanSign_2(_sum_1(_each), _k);
          }, ["each"]),
        );
      }, ["triple"]),
    );
  }, ["n"]),
]]);
_declareMethodList_3(["Function"], "IntegerSequence", [[
  ["binomialTransform"],
  ["f/1"],
  "eyA6Zi8xIHwKCQl7IDpuIHwKCQkJMEwudG8obikuc3VtIHsgOmsgfAoJCQkJYmlub21pYWwobiwgaykgKiBmKGspCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_f_1) {
    sl.splArityCheck(_f_1, 1, "Function definition: _f_1"); /* Statements */
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _sum_2(
        _to_2(0n, _n),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(_binomial_2(_n, _k), _f_1(_k));
        }, ["k"]),
      );
    }, ["n"]);
  }, ["f/1"]),
], [
  ["dispersionArray"],
  ["f/1", "shape"],
  "eyA6Zi8xIDpzaGFwZSB8CgkJbGV0IFttLCBuXSA9IHNoYXBlIC0gMUw7CgkJbGV0IGcgPSB7IDp4IHwKCQkJbGV0IHkgPSB4Lm51Yi5zb3J0OwoJCQlsZXQgayA9IHkuc2l6ZTsKCQkJeyA6aSB8CgkJCQlpICsgMUwKCQkJfS5uZXN0V2hpbGUoMUwpIHsgOmkgfAoJCQkJaSA8PSBrICYgewoJCQkJCXlbaV0gPD0gaQoJCQkJfQoJCQl9CgkJfTsKCQlsZXQgciA9IFtmLzEubmVzdExpc3QoMSwgbildOwoJCW0udGltZXNSZXBlYXQgewoJCQlyLmFkZCEoZi8xLm5lc3RMaXN0KGcoci5mbGF0dGVuKSwgbikpCgkJfTsKCQlyCgl9",
  sl.annotateFunction(function (_f_1, _shape) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _f_1, _shape",
    ); /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_hyphenMinus_2(_shape, 1n), 2n);
    let _m = _at_2(__SplVar6, 1n);
    let _n = _at_2(__SplVar6, 2n);
    let _g_1 = sl.annotateFunction(function (_x) {
      /* Statements */
      let _y = _sort_1(_nub_1(_x));
      let _k = _size_1(_y);
      return _nestWhile_3(
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _plusSign_2(_i, 1n);
        }, ["i"]),
        1n,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _ampersand_2(
            _lessThanSignEqualsSign_2(_i, _k),
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSignEqualsSign_2(_at_2(_y, _i), _i);
            }, []),
          );
        }, ["i"]),
      );
    }, ["x"]);
    sl.splArityCheck(_g_1, 1, "Initializer: _g_1");
    let _r = [_nestList_3(_f_1, 1n, _n)];
    _timesRepeat_2(
      _m,
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_r, _nestList_3(_f_1, _g_1(_flatten_1(_r)), _n));
      }, []),
    );
    return _r;
  }, ["f/1", "shape"]),
], [
  ["eulerTransform"],
  ["a/1"],
  "eyA6YS8xIHwKCQlsZXQgYi8xID0geyA6biB8CgkJCShuID0gMEwpLmlmIHsKCQkJCTFMCgkJCX0gewoJCQkJbGV0IHMgPSAxTC50byhuKS5zdW0geyA6aiB8CgkJCQkJai5kaXZpc29ycy5zdW0geyA6ZCB8CgkJCQkJCWQgKiBhKGQpCgkJCQkJfSAqIGIobiAtIGopCgkJCQl9OwoJCQkJcyAvLyBuCgkJCX0KCQl9Lm1lbW9pemUodHJ1ZSk7CgkJYi8xCgl9",
  sl.annotateFunction(function (_a_1) {
    sl.splArityCheck(_a_1, 1, "Function definition: _a_1"); /* Statements */
    let _b_1 = _memoize_2(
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
            let _s = _sum_2(
              _to_2(1n, _n),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _asterisk_2(
                  _sum_2(
                    _divisors_1(_j),
                    sl.annotateFunction(function (_d) {
                      /* Statements */
                      return _asterisk_2(_d, _a_1(_d));
                    }, ["d"]),
                  ),
                  _b_1(_hyphenMinus_2(_n, _j)),
                );
              }, ["j"]),
            );
            return _solidusSolidus_2(_s, _n);
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_b_1, 1, "Initializer: _b_1");
    return _b_1;
  }, ["a/1"]),
], [
  ["inverseBinomialTransform"],
  ["f/1"],
  "eyA6Zi8xIHwKCQl7IDpuIHwKCQkJMEwudG8obikuc3VtIHsgOmsgfAoJCQkJbGV0IGEgPSAtMUwgXiAobiAtIGspOwoJCQkJbGV0IGIgPSBiaW5vbWlhbChuLCBrKTsKCQkJCWEgKiBiICogZihrKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_f_1) {
    sl.splArityCheck(_f_1, 1, "Function definition: _f_1"); /* Statements */
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _sum_2(
        _to_2(0n, _n),
        sl.annotateFunction(function (_k) {
          /* Statements */
          let _a = _circumflexAccent_2(-1n, _hyphenMinus_2(_n, _k));
          let _b = _binomial_2(_n, _k);
          return _asterisk_2(_asterisk_2(_a, _b), _f_1(_k));
        }, ["k"]),
      );
    }, ["n"]);
  }, ["f/1"]),
]]);
_declareMethodList_3(["@Sequence"], "IntegerSequence", [[
  ["runLengthTransform"],
  ["x", "f/1"],
  "eyA6eCA6Zi8xIHwKCQl4LmNvbGxlY3QgeyA6biB8CgkJCW4uYmluYXJ5RXhwYW5zaW9uCgkJCS5ydW5MZW5ndGhzT2YoMUwpCgkJCS5jb2xsZWN0KGYvMSkucHJvZHVjdAoJCX0KCX0=",
  sl.annotateFunction(function (_x, _f_1) {
    sl.splArityCheck(_f_1, 1, "Function definition: _x, _f_1"); /* Statements */
    return _collect_2(
      _x,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _product_1(
          _collect_2(_runLengthsOf_2(_binaryExpansion_1(_n), 1n), _f_1),
        );
      }, ["n"]),
    );
  }, ["x", "f/1"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "IntegerSequence", [[
  ["runLengthTransform"],
  ["n", "f/1"],
  "eyA6biA6Zi8xIHwKCQlydW5MZW5ndGhUcmFuc2Zvcm0oUmFuZ2UoMEwsIG4gLSAxTCwgMUwpLCBmLzEpCgl9",
  sl.annotateFunction(function (_n, _f_1) {
    sl.splArityCheck(_f_1, 1, "Function definition: _n, _f_1"); /* Statements */
    return _runLengthTransform_2(
      _Range_3(0n, _hyphenMinus_2(_n, 1n), 1n),
      _f_1,
    );
  }, ["n", "f/1"]),
]]);
_declareMethodList_3(["List"], "IntegerSequence", [[
  ["binomialTransform"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi56ZXJvSW5kZXhlZExpc3RUcmFuc2Zvcm0oCgkJCWJpbm9taWFsVHJhbnNmb3JtLzEKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _zeroIndexedListTransform_2(_self, _binomialTransform_1);
  }, ["self"]),
], [
  ["dispersionArray"],
  ["a", "shape"],
  "eyA6YSA6c2hhcGUgfAoJCXsgOm4gfAoJCQlhW25dCgkJfS5kaXNwZXJzaW9uQXJyYXkoc2hhcGUpCgl9",
  sl.annotateFunction(function (_a, _shape) {
    /* Statements */
    return _dispersionArray_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _at_2(_a, _n);
      }, ["n"]),
      _shape,
    );
  }, ["a", "shape"]),
], [
  ["inverseBinomialTransform"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi56ZXJvSW5kZXhlZExpc3RUcmFuc2Zvcm0oCgkJCWludmVyc2VCaW5vbWlhbFRyYW5zZm9ybS8xCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _zeroIndexedListTransform_2(_self, _inverseBinomialTransform_1);
  }, ["self"]),
], [
  ["inverseMoebiusTransform"],
  ["a"],
  "eyA6YSB8CgkJbGV0IGsgPSBhLnNpemU7CgkJMS50b0NvbGxlY3QoaykgeyA6biB8CgkJCW4uZGl2aXNvclN1bSB7IDpkIHwKCQkJCWFbZF0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _k = _size_1(_a);
    return _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _divisorSum_2(
          _n,
          sl.annotateFunction(function (_d) {
            /* Statements */
            return _at_2(_a, _d);
          }, ["d"]),
        );
      }, ["n"]),
    );
  }, ["a"]),
], [
  ["lodumoTransform"],
  ["a", "m"],
  "eyA6YSA6bSB8CgkJbGV0IHogPSBJZGVudGl0eVNldCgpOwoJCWEuY29sbGVjdCB7IDppIHwKCQkJbGV0IGUgPSAwTC50byhJbmZpbml0eSkuZGV0ZWN0IHsgOmogfAoJCQkJei5pbmNsdWRlcyhqKS5ub3QgJiB7CgkJCQkJKGkgJSBtKSA9IChqICUgbSkKCQkJCX0KCQkJfTsKCQkJei5hZGQhKGUpOwoJCQllCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _m) {
    /* Statements */
    let _z = _IdentitySet_0();
    return _collect_2(
      _a,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _e = _detect_2(
          _to_2(0n, Infinity),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ampersand_2(
              _not_1(_includes_2(_z, _j)),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(
                  _percentSign_2(_i, _m),
                  _percentSign_2(_j, _m),
                );
              }, []),
            );
          }, ["j"]),
        );
        _addInPlace_2(_z, _e);
        return _e;
      }, ["i"]),
    );
  }, ["a", "m"]),
], [
  ["moebiusTransform"],
  ["a"],
  "eyA6YSB8CgkJbGV0IGsgPSBhLnNpemU7CgkJMS50b0NvbGxlY3QoaykgeyA6biB8CgkJCW4uZGl2aXNvclN1bSB7IDpkIHwKCQkJCShuIC8vIGQpLm1vZWJpdXNNdSAqIGFbZF0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _k = _size_1(_a);
    return _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _divisorSum_2(
          _n,
          sl.annotateFunction(function (_d) {
            /* Statements */
            return _asterisk_2(
              _moebiusMu_1(_solidusSolidus_2(_n, _d)),
              _at_2(_a, _d),
            );
          }, ["d"]),
        );
      }, ["n"]),
    );
  }, ["a"]),
], [
  ["ordinalTransform"],
  ["a"],
  "eyA6YSB8CgkJbGV0IGMgPSBEaWN0aW9uYXJ5KCk7CgkJbGV0IGsgPSBhLnNpemU7CgkJMS50b0NvbGxlY3QoaykgeyA6biB8CgkJCWxldCBlID0gYVtuXTsKCQkJbGV0IGkgPSBjLmxvb2t1cChlLCAwKTsKCQkJY1tlXSA6PSBpICsgMTsKCQkJaSArIDEKCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _c = _Dictionary_0();
    let _k = _size_1(_a);
    return _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _e = _at_2(_a, _n);
        let _i = _lookup_3(_c, _e, 0n);
        _putInPlace_3(_c, _e, _plusSign_2(_i, 1n));
        return _plusSign_2(_i, 1n);
      }, ["n"]),
    );
  }, ["a"]),
], [
  ["restrictedGrowthSequenceTransform"],
  ["a"],
  "eyA6YSB8CgkJbGV0IG0gPSBEaWN0aW9uYXJ5KCk7CgkJbGV0IGIgPSBMaXN0KGEuc2l6ZSwgbmlsKTsKCQlsZXQgdSA9IDE7CgkJMS50b0RvKGEuc2l6ZSkgeyA6aSB8CgkJCWxldCBlID0gYVtpXTsKCQkJbS5pbmNsdWRlc0tleShlKS5pZiB7CgkJCQlsZXQgcCA9IG1bZV07CgkJCQliW2ldIDo9IGJbcF0KCQkJfSB7CgkJCQltW2VdIDo9IGk7CgkJCQliW2ldIDo9IHU7CgkJCQl1IDo9IHUgKyAxCgkJCX0KCQl9OwoJCWIKCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _m = _Dictionary_0();
    let _b = _List_2(_size_1(_a), null);
    let _u = 1n;
    _toDo_3(
      1n,
      _size_1(_a),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _e = _at_2(_a, _i);
        return _if_3(
          _includesKey_2(_m, _e),
          sl.annotateFunction(function () {
            /* Statements */
            let _p = _at_2(_m, _e);
            return _putInPlace_3(_b, _i, _at_2(_b, _p));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_m, _e, _i);
            _putInPlace_3(_b, _i, _u);
            return _u = _plusSign_2(_u, 1n);
          }, []),
        );
      }, ["i"]),
    );
    return _b;
  }, ["a"]),
], [
  ["shadowTransform"],
  ["x"],
  "eyA6eCB8CgkJMUwudG9Db2xsZWN0KHguc2l6ZSAtIDFMKSB7IDpuIHwKCQkJMUwudG8obikuc3VtIHsgOmogfAoJCQkJKHhbal0gJSBuID0gMEwpLmJvb2xlCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _toCollect_3(
      1n,
      _hyphenMinus_2(_size_1(_x), 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _sum_2(
          _to_2(1n, _n),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _boole_1(
              _equalsSign_2(_percentSign_2(_at_2(_x, _j), _n), 0n),
            );
          }, ["j"]),
        );
      }, ["n"]),
    );
  }, ["x"]),
], [
  ["zeroIndexedListTransform"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBuID0gc2VsZi5zaXplIC0gMUw7CgkJbGV0IGYvMSA9IGFGdW5jdGlvbigKCQkJeyA6aSB8CgkJCQlzZWxmW2kgKyAxXQoJCQl9CgkJKTsKCQkwTC50b0NvbGxlY3QobiwgZi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _n = _hyphenMinus_2(_size_1(_self), 1n);
    let _f_1 = _aFunction_1(sl.annotateFunction(function (_i) {
      /* Statements */
      return _at_2(_self, _plusSign_2(_i, 1n));
    }, ["i"]));
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _toCollect_3(0n, _n, _f_1);
  }, ["self", "aFunction/1"]),
]]);
_declareMethodList_3(["List"], "IntegerSequence", [[
  ["integerSequenceColumnSparseArray"],
  ["x", "reverse"],
  "eyA6eCA6cmV2ZXJzZSB8CgkJbGV0IHIgPSB4LnNpemU7CgkJbGV0IFttLCBuXSA9IHgubWluTWF4OwoJCWxldCBjID0gbiAtIG0gKyAxTDsKCQkxTC50b0NvbGxlY3QocikgeyA6aSB8CgkJCWxldCBqID0gcmV2ZXJzZS5pZiB7CgkJCQljIC0geFtpXSArIDFMCgkJCX0gewoJCQkJeFtpXQoJCQl9OwoJCQlbaSwgal0gLT4gMUwKCQl9LlNwYXJzZUFycmF5KFtyLCBjXSwgMEwpCgl9",
  sl.annotateFunction(function (_x, _reverse) {
    /* Statements */
    let _r = _size_1(_x);
    let __SplVar7 = _assertIsOfSize_2(_minMax_1(_x), 2n);
    let _m = _at_2(__SplVar7, 1n);
    let _n = _at_2(__SplVar7, 2n);
    let _c = _plusSign_2(_hyphenMinus_2(_n, _m), 1n);
    return _SparseArray_3(
      _toCollect_3(
        1n,
        _r,
        sl.annotateFunction(function (_i) {
          /* Statements */
          let _j = _if_3(
            _reverse,
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(_hyphenMinus_2(_c, _at_2(_x, _i)), 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _at_2(_x, _i);
            }, []),
          );
          return _hyphenMinusGreaterThanSign_2([_i, _j], 1n);
        }, ["i"]),
      ),
      [_r, _c],
      0n,
    );
  }, ["x", "reverse"]),
], [
  ["integerSequenceMatrix"],
  ["v", "kind"],
  "eyA6diBJbnRlZ2VyVmVjdG9yIDpraW5kIFN0cmluZyB8CgkJdi5pbnRlZ2VyU2VxdWVuY2VTcGFyc2VBcnJheShraW5kKS5ub3JtYWxBcnJheQoJfQ==",
  sl.annotateFunction(function (_v, _kind) {
    /* Statements */
    _v = _IntegerVector_1(_v);
    _kind = _String_1(_kind);
    return _normalArray_1(_integerSequenceSparseArray_2(_v, _kind));
  }, ["v", "kind"]),
], [
  ["integerSequenceRowSparseArray"],
  ["y", "reverse"],
  "eyA6eSA6cmV2ZXJzZSB8CgkJbGV0IGMgPSB5LnNpemU7CgkJbGV0IFttLCBuXSA9IHkubWluTWF4Lkw7CgkJbGV0IHIgPSBuIC0gbSArIDFMOwoJCTFMLnRvQ29sbGVjdChjKSB7IDppIHwKCQkJbGV0IGogPSByZXZlcnNlLmlmIHsKCQkJCXIgLSB5W2ldICsgMUwKCQkJfSB7CgkJCQl5W2ldCgkJCX07CgkJCVtqLCBpXSAtPiAxTAoJCX0uU3BhcnNlQXJyYXkoW3IsIGNdLCAwTCkKCX0=",
  sl.annotateFunction(function (_y, _reverse) {
    /* Statements */
    let _c = _size_1(_y);
    let __SplVar8 = _assertIsOfSize_2(_L_1(_minMax_1(_y)), 2n);
    let _m = _at_2(__SplVar8, 1n);
    let _n = _at_2(__SplVar8, 2n);
    let _r = _plusSign_2(_hyphenMinus_2(_n, _m), 1n);
    return _SparseArray_3(
      _toCollect_3(
        1n,
        _c,
        sl.annotateFunction(function (_i) {
          /* Statements */
          let _j = _if_3(
            _reverse,
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(_hyphenMinus_2(_r, _at_2(_y, _i)), 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _at_2(_y, _i);
            }, []),
          );
          return _hyphenMinusGreaterThanSign_2([_j, _i], 1n);
        }, ["i"]),
      ),
      [_r, _c],
      0n,
    );
  }, ["y", "reverse"]),
], [
  ["integerSequenceSparseArray"],
  ["v", "kind"],
  "eyA6diA6a2luZCB8CgkJa2luZC5jYXNlT2YoCgkJCVsKCQkJCSdDb2x1bW4nIC0+IHsKCQkJCQl2LmludGVnZXJTZXF1ZW5jZUNvbHVtblNwYXJzZUFycmF5KGZhbHNlKQoJCQkJfSwKCQkJCSdDb2x1bW5SZXZlcnNlJyAtPiB7CgkJCQkJdi5pbnRlZ2VyU2VxdWVuY2VDb2x1bW5TcGFyc2VBcnJheSh0cnVlKQoJCQkJfSwKCQkJCSdSb3cnIC0+IHsKCQkJCQl2LmludGVnZXJTZXF1ZW5jZVJvd1NwYXJzZUFycmF5KGZhbHNlKQoJCQkJfSwKCQkJCSdSb3dSZXZlcnNlJyAtPiB7CgkJCQkJdi5pbnRlZ2VyU2VxdWVuY2VSb3dTcGFyc2VBcnJheSh0cnVlKQoJCQkJfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_v, _kind) {
    /* Statements */
    return _caseOf_2(_kind, [
      _hyphenMinusGreaterThanSign_2(
        "Column",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerSequenceColumnSparseArray_2(_v, false);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "ColumnReverse",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerSequenceColumnSparseArray_2(_v, true);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Row",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerSequenceRowSparseArray_2(_v, false);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "RowReverse",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerSequenceRowSparseArray_2(_v, true);
        }, []),
      ),
    ]);
  }, ["v", "kind"]),
]]);
_declareMethodList_3(["Fraction"], "IntegerSequence", [[
  ["collatzSequence"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHIgPSBbXTsKCQl7CgkJCXIuaW5jbHVkZXMoeCkKCQl9LndoaWxlRmFsc2UgewoJCQlyLmFkZCEoeCk7CgkJCXgubnVtZXJhdG9yLmlzRXZlbi5pZiB7CgkJCQl4IDo9IHggLyAyTAoJCQl9IHsKCQkJCXggOj0gM0wgKiB4ICsgMUwKCQkJfQoJCX07CgkJci5hZGQhKHgpOwoJCXIKCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _r = [];
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_r, _x);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_r, _x);
        return _if_3(
          _isEven_1(_numerator_1(_x)),
          sl.annotateFunction(function () {
            /* Statements */
            return _x = _solidus_2(_x, 2n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _x = _plusSign_2(_asterisk_2(3n, _x), 1n);
          }, []),
        );
      }, []),
    );
    _addInPlace_2(_r, _x);
    return _r;
  }, ["x"]),
]]);
_declareMethodList_3(["List"], "IntegerSequence", [[
  ["leastExcludedSequence"],
  ["i", "k", "f/3"],
  "eyA6aSA6ayA6Zi8zIHwKCQlsZXQgaiA9IGkuc2l6ZTsKCQlsZXQgdSA9IDFMLnRvKEluZmluaXR5KTsKCQlsZXQgYSA9IE1hcCB7IDpuIHwKCQkJKG4gPD0gaikuaWYgewoJCQkJaVtuXQoJCQl9IHsKCQkJCXUuZGV0ZWN0IHsgOm0gfAoJCQkJCWEuaW5jbHVkZXMobSkubm90ICYgewoJCQkJCQlmKGEsIG4sIG0pCgkJCQkJfQoJCQkJfQoJCQl9CgkJfTsKCQlhWzFMIC4uIGtdCgl9",
  sl.annotateFunction(function (_i, _k, _f_3) {
    sl.splArityCheck(
      _f_3,
      3,
      "Function definition: _i, _k, _f_3",
    ); /* Statements */
    let _j = _size_1(_i);
    let _u = _to_2(1n, Infinity);
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_n, _j),
        sl.annotateFunction(function () {
          /* Statements */
          return _at_2(_i, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _detect_2(
            _u,
            sl.annotateFunction(function (_m) {
              /* Statements */
              return _ampersand_2(
                _not_1(_includes_2(_a, _m)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _f_3(_a, _n, _m);
                }, []),
              );
            }, ["m"]),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _k));
  }, ["i", "k", "f/3"]),
]]);
_declareMethodList_3(["@Collection"], "IntegerSequence", [[
  ["characteristicFunction"],
  ["a", "i"],
  "eyA6YSA6aSB8CgkJaS5jb2xsZWN0IHsgOm4gfAoJCQlhLmluY2x1ZGVzKG4pLmJvb2xlCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _i) {
    /* Statements */
    return _collect_2(
      _i,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _boole_1(_includes_2(_a, _n));
      }, ["n"]),
    );
  }, ["a", "i"]),
], [
  ["characteristicFunction"],
  ["a"],
  "eyA6YSB8CgkJbGV0IGsgPSBhLm1heDsKCQlhLmNoYXJhY3RlcmlzdGljRnVuY3Rpb24oMS50byhrKSkKCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _k = _max_1(_a);
    return _characteristicFunction_2(_a, _to_2(1n, _k));
  }, ["a"]),
]]);
_declareMethodList_3(["Function"], "IntegerSequence", [[
  ["characteristicFunction"],
  ["f/1", "i"],
  "eyA6Zi8xIDppIHwKCQlpLmNvbGxlY3QgeyA6biB8CgkJCWYobikuYm9vbGUKCQl9Cgl9",
  sl.annotateFunction(function (_f_1, _i) {
    sl.splArityCheck(_f_1, 1, "Function definition: _f_1, _i"); /* Statements */
    return _collect_2(
      _i,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _boole_1(_f_1(_n));
      }, ["n"]),
    );
  }, ["f/1", "i"]),
]]);
_declareMethodList_3(["String"], "IntegerSequence", [[
  ["pisotSequence"],
  ["k", "x", "y", "m"],
  "eyA6ayA6eCA6eSA6bSB8CgkJay5jYXNlT2YoCgkJCVsKCQkJCSdFJyAtPiB7CgkJCQkJeyA6YSA6biB8CgkJCQkJCShhW24gLSAxXSBeIDJMIC8gYVtuIC0gMl0gKyAoMUwgLyAyKSkuZmxvb3IKCQkJCQl9LnJlY3VycmVuY2VUYWJsZShbeCwgeV0sIG0pCgkJCQl9LAoJCQkJJ0wnIC0+IHsKCQkJCQl7IDphIDpuIHwKCQkJCQkJKGFbbiAtIDFdIF4gMkwgLyBhW24gLSAyXSkuY2VpbGluZwoJCQkJCX0ucmVjdXJyZW5jZVRhYmxlKFt4LCB5XSwgbSkKCQkJCX0sCgkJCQknUCcgLT4gewoJCQkJCXsgOmEgOm4gfAoJCQkJCQkoYVtuIC0gMV0gXiAyTCAvIGFbbiAtIDJdIC0gMS8yKS5jZWlsaW5nCgkJCQkJfS5yZWN1cnJlbmNlVGFibGUoW3gsIHldLCBtKQoJCQkJfSwKCQkJCSdUJyAtPiB7CgkJCQkJeyA6YSA6biB8CgkJCQkJCShhW24gLSAxXSBeIDJMIC8gYVtuIC0gMl0pLmZsb29yCgkJCQkJfS5yZWN1cnJlbmNlVGFibGUoW3gsIHldLCBtKQoJCQkJfSwKCQkJCSdTJyAtPiB7CgkJCQkJeyA6YSA6biB8CgkJCQkJCShhW24gLSAxXSBeIDJMIC8gYVtuIC0gMl0gKyAxTCkuZmxvb3IKCQkJCQl9LnJlY3VycmVuY2VUYWJsZShbeCwgeV0sIG0pCgkJCQl9CgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_k, _x, _y, _m) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "E",
        sl.annotateFunction(function () {
          /* Statements */
          return _recurrenceTable_3(
            sl.annotateFunction(function (_a, _n) {
              /* Statements */
              return _floor_1(
                _plusSign_2(
                  _solidus_2(
                    _circumflexAccent_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), 2n),
                    _at_2(_a, _hyphenMinus_2(_n, 2n)),
                  ),
                  _solidus_2(1n, 2n),
                ),
              );
            }, ["a", "n"]),
            [_x, _y],
            _m,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "L",
        sl.annotateFunction(function () {
          /* Statements */
          return _recurrenceTable_3(
            sl.annotateFunction(function (_a, _n) {
              /* Statements */
              return _ceiling_1(
                _solidus_2(
                  _circumflexAccent_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), 2n),
                  _at_2(_a, _hyphenMinus_2(_n, 2n)),
                ),
              );
            }, ["a", "n"]),
            [_x, _y],
            _m,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "P",
        sl.annotateFunction(function () {
          /* Statements */
          return _recurrenceTable_3(
            sl.annotateFunction(function (_a, _n) {
              /* Statements */
              return _ceiling_1(
                _hyphenMinus_2(
                  _solidus_2(
                    _circumflexAccent_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), 2n),
                    _at_2(_a, _hyphenMinus_2(_n, 2n)),
                  ),
                  _Fraction_2(1n, 2n),
                ),
              );
            }, ["a", "n"]),
            [_x, _y],
            _m,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "T",
        sl.annotateFunction(function () {
          /* Statements */
          return _recurrenceTable_3(
            sl.annotateFunction(function (_a, _n) {
              /* Statements */
              return _floor_1(
                _solidus_2(
                  _circumflexAccent_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), 2n),
                  _at_2(_a, _hyphenMinus_2(_n, 2n)),
                ),
              );
            }, ["a", "n"]),
            [_x, _y],
            _m,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "S",
        sl.annotateFunction(function () {
          /* Statements */
          return _recurrenceTable_3(
            sl.annotateFunction(function (_a, _n) {
              /* Statements */
              return _floor_1(
                _plusSign_2(
                  _solidus_2(
                    _circumflexAccent_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), 2n),
                    _at_2(_a, _hyphenMinus_2(_n, 2n)),
                  ),
                  1n,
                ),
              );
            }, ["a", "n"]),
            [_x, _y],
            _m,
          );
        }, []),
      ),
    ]);
  }, ["k", "x", "y", "m"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "IntegerSequence", [[
  ["langtonsAntPath"],
  ["n", "c", "b", "d"],
  "eyA6biA6YyA6YiA6ZCB8CgkJbGV0IHN0ZXBzID0gWzFMIDBMOyAwTCAxTDsgLTFMIDBMOyAwTCAtMUxdOwoJCWxldCBjZWxscyA9IElkZW50aXR5U2V0KGIuc3F1YXJlU3BpcmFsUmFuayk7CgkJbGV0IFt4LCB5XSA9IGM7CgkJbGV0IHBhdGggPSBbY107CgkJKG4gLSAxTCkudGltZXNSZXBlYXQgewoJCQlsZXQgciA9IHNxdWFyZVNwaXJhbFJhbmsoeCwgeSwgMUwpOwoJCQljZWxscy5pbmNsdWRlcyhyKS5pZiB7CgkJCQljZWxscy5yZW1vdmUhKHIpOwoJCQkJZCA6PSBkICsgMUwKCQkJfSB7CgkJCQljZWxscy5hZGQhKHIpOwoJCQkJZCA6PSBkIC0gMUwKCQkJfTsKCQkJW3gsIHldIDo9IFt4LCB5XSArIHN0ZXBzW2QubW9kKDRMLCAxTCldOwoJCQlwYXRoLmFkZCEoW3gsIHldKQoJCX07CgkJcGF0aAoJfQ==",
  sl.annotateFunction(function (_n, _c, _b, _d) {
    /* Statements */
    let _steps = [[1n, 0n], [0n, 1n], [-1n, 0n], [0n, -1n]];
    let _cells = _IdentitySet_1(_squareSpiralRank_1(_b));
    let __SplVar9 = _assertIsOfSize_2(_c, 2n);
    let _x = _at_2(__SplVar9, 1n);
    let _y = _at_2(__SplVar9, 2n);
    let _path = [_c];
    _timesRepeat_2(
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = _squareSpiralRank_3(_x, _y, 1n);
        _if_3(
          _includes_2(_cells, _r),
          sl.annotateFunction(function () {
            /* Statements */
            _removeInPlace_2(_cells, _r);
            return _d = _plusSign_2(_d, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_cells, _r);
            return _d = _hyphenMinus_2(_d, 1n);
          }, []),
        );
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar10 = _plusSign_2(
            [_x, _y],
            _at_2(_steps, _mod_3(_d, 4n, 1n)),
          );
          _x = _at_2(__SplVar10, 1n);
          return _y = _at_2(__SplVar10, 2n);
        }, []));
        return _addInPlace_2(_path, [_x, _y]);
      }, []),
    );
    return _path;
  }, ["n", "c", "b", "d"]),
], [
  ["langtonsAntPath"],
  ["n"],
  "eyA6biB8CgkJbi5sYW5ndG9uc0FudFBhdGgoWzBMLCAwTF0sIFtdLCAzTCkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _langtonsAntPath_4(_n, [0n, 0n], [], 3n);
  }, ["n"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "IntegerSequence", [[
  ["cantorPairingFunction"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJeC5zcXVhcmUgKyB4ICsgKDJMICogeCAqIHkpICsgKDNMICogeSkgKyB5LnNxdWFyZSAvLyAyTAoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _solidusSolidus_2(
      _plusSign_2(
        _plusSign_2(
          _plusSign_2(
            _plusSign_2(_square_1(_x), _x),
            _asterisk_2(_asterisk_2(2n, _x), _y),
          ),
          _asterisk_2(3n, _y),
        ),
        _square_1(_y),
      ),
      2n,
    );
  }, ["x", "y"]),
], [
  ["inverseCantorPairingFunction"],
  ["z"],
  "eyA6eiB8CgkJbGV0IHcgPSAoKCgoOC4wICogeikgKyAxLjApLnNxcnQgLSAxLjApIC8gMi4wKS5mbG9vci5MOwoJCWxldCB0ID0gKHcuc3F1YXJlICsgdykgLy8gMkw7CgkJbGV0IHkgPSB6IC0gdDsKCQlsZXQgeCA9IHcgLSB5OwoJCVt4LCB5XQoJfQ==",
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _w = _L_1(
      _floor_1(
        _solidus_2(
          _hyphenMinus_2(_sqrt_1(_plusSign_2(_asterisk_2(8.0, _z), 1.0)), 1.0),
          2.0,
        ),
      ),
    );
    let _t = _solidusSolidus_2(_plusSign_2(_square_1(_w), _w), 2n);
    let _y = _hyphenMinus_2(_z, _t);
    let _x = _hyphenMinus_2(_w, _y);
    return [_x, _y];
  }, ["z"]),
], [
  ["inverseRosenbergStrongPairingFunction"],
  ["z"],
  "eyA6eiB8CgkJbGV0IG0gPSB6LmludGVnZXJTcXVhcmVSb290OwoJCWxldCBuID0gbS5zcXVhcmU7CgkJKHogLSBuIDwgbSkuaWYgewoJCQlbeiAtIG4sIG1dCgkJfSB7CgkJCVttLCBuICsgKDJMICogbSkgLSB6XQoJCX0KCX0=",
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _m = _integerSquareRoot_1(_z);
    let _n = _square_1(_m);
    return _if_3(
      _lessThanSign_2(_hyphenMinus_2(_z, _n), _m),
      sl.annotateFunction(function () {
        /* Statements */
        return [_hyphenMinus_2(_z, _n), _m];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [_m, _hyphenMinus_2(_plusSign_2(_n, _asterisk_2(2n, _m)), _z)];
      }, []),
    );
  }, ["z"]),
], [
  ["rosenbergStrongPairingFunction"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJbGV0IGEgPSB4Lm1heCh5KTsKCQlhLnNxdWFyZSArIGEgKyB4IC0geQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _a = _max_2(_x, _y);
    return _hyphenMinus_2(_plusSign_2(_plusSign_2(_square_1(_a), _a), _x), _y);
  }, ["x", "y"]),
]]);
_declareMethodList_3(["List"], "IntegerSequence", [[
  ["cantorPairingFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQljYW50b3JQYWlyaW5nRnVuY3Rpb24oeCwgeSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        let __SplVar11 = _assertIsOfSize_2(_v, 2n);
        let _x = _at_2(__SplVar11, 1n);
        let _y = _at_2(__SplVar11, 2n);
        return _cantorPairingFunction_2(_x, _y);
      }, ["v"]),
    );
  }, ["self"]),
], [
  ["rosenbergStrongPairingFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQlsZXQgYSA9IHgubWF4KHkpOwoJCQlhLnNxdWFyZSArIGEgKyB4IC0geQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        let __SplVar12 = _assertIsOfSize_2(_v, 2n);
        let _x = _at_2(__SplVar12, 1n);
        let _y = _at_2(__SplVar12, 2n);
        let _a = _max_2(_x, _y);
        return _hyphenMinus_2(
          _plusSign_2(_plusSign_2(_square_1(_a), _a), _x),
          _y,
        );
      }, ["v"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "IntegerSequence", [[
  ["inverseCantorPairingFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGludmVyc2VDYW50b3JQYWlyaW5nRnVuY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _inverseCantorPairingFunction_1);
  }, ["self"]),
], [
  ["inverseRosenbergStrongPairingFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGludmVyc2VSb3NlbmJlcmdTdHJvbmdQYWlyaW5nRnVuY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _inverseRosenbergStrongPairingFunction_1);
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "IntegerSequence", [[
  ["christoffelWord"],
  ["c", "k"],
  "eyA6YyA6ayB8CgkJbGV0IHggPSAxOwoJCWxldCB5ID0gMDsKCQlsZXQgYSA9IFswXTsKCQkxLnRvRG8oayAtIDEpIHsgOm4gfAoJCQkoKHkgKyAxKSA8PSAoYyAqIHgpKS5pZiB7CgkJCQlhLmFkZCEoMSk7CgkJCQl5IDo9IHkgKyAxCgkJCX0gewoJCQkJYS5hZGQhKDApOwoJCQkJeCA6PSB4ICsgMQoJCQl9CgkJfTsKCQlhCgl9",
  sl.annotateFunction(function (_c, _k) {
    /* Statements */
    let _x = 1n;
    let _y = 0n;
    let _a = [0n];
    _toDo_3(
      1n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_plusSign_2(_y, 1n), _asterisk_2(_c, _x)),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_a, 1n);
            return _y = _plusSign_2(_y, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_a, 0n);
            return _x = _plusSign_2(_x, 1n);
          }, []),
        );
      }, ["n"]),
    );
    return _a;
  }, ["c", "k"]),
], [
  ["sturmianWord"],
  ["c", "k"],
  "eyA6YyA6ayB8CgkJMS50b0NvbGxlY3QoaykgeyA6biB8CgkJCWZsb29yKChuICsgMSkgKiBjKSAtIGZsb29yKG4gKiBjKQoJCX0KCX0=",
  sl.annotateFunction(function (_c, _k) {
    /* Statements */
    return _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _hyphenMinus_2(
          _floor_1(_asterisk_2(_plusSign_2(_n, 1n), _c)),
          _floor_1(_asterisk_2(_n, _c)),
        );
      }, ["n"]),
    );
  }, ["c", "k"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "IntegerSequence", [[
  ["rationalOrderingFibonacci"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6ciB8CgkJCSgKCQkJCXIuY29sbGVjdCB7IDp4IHwKCQkJCQkoeCA+IDFMKS5pZiB7CgkJCQkJCVt4LCAxTCAvIHggLSAxTF0KCQkJCQl9IHsKCQkJCQkJW3ggLyAxTF0KCQkJCQl9CgkJCQl9LmNhdGVuYXRlCgkJCSkgKyAxTAoJCX0ubmVzdExpc3QoWzEvMV0sIHNlbGYgLSAxTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nestList_3(
      sl.annotateFunction(function (_r) {
        /* Statements */
        return _plusSign_2(
          _catenate_1(_collect_2(
            _r,
            sl.annotateFunction(function (_x) {
              /* Statements */
              return _if_3(
                _greaterThanSign_2(_x, 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return [_x, _hyphenMinus_2(_solidus_2(1n, _x), 1n)];
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return [_solidus_2(_x, 1n)];
                }, []),
              );
            }, ["x"]),
          )),
          1n,
        );
      }, ["r"]),
      [_Fraction_2(1n, 1n)],
      _hyphenMinus_2(_self, 1n),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "IntegerSequence", [[
  ["rationalOrdering"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNhc2VPZigKCQkJWwoJCQkJJ0ZpYm9uYWNjaScgLT4gewoJCQkJCWxldCBhID0gYW5JbnRlZ2VyLmZpYm9uYWNjaVNlcXVlbmNlVXBUbzsKCQkJCQlsZXQgYiA9IGEuc2l6ZSAtIDJMOwoJCQkJCWxldCBjID0gYi5yYXRpb25hbE9yZGVyaW5nRmlib25hY2NpOwoJCQkJCWMuY2F0ZW5hdGUuZmlyc3QoYW5JbnRlZ2VyKQoJCQkJfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _caseOf_2(_self, [
      _hyphenMinusGreaterThanSign_2(
        "Fibonacci",
        sl.annotateFunction(function () {
          /* Statements */
          let _a = _fibonacciSequenceUpTo_1(_anInteger);
          let _b = _hyphenMinus_2(_size_1(_a), 2n);
          let _c = _rationalOrderingFibonacci_1(_b);
          return _first_2(_catenate_1(_c), _anInteger);
        }, []),
      ),
    ]);
  }, ["self", "anInteger"]),
]]);
