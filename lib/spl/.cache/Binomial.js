/*  Requires: Collection Integer Number  */

_declareMethodList_3(["@Number"], "Binomial", [[
  ["binomial"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJay5pc0NvbGxlY3Rpb24uaWYgewoJCQlrLmFkYXB0VG9OdW1iZXJBbmRBcHBseShuLCBiaW5vbWlhbC8yKQoJCX0gewoJCQlrLmlzWmVyby5pZiB7CgkJCQkxTAoJCQl9IHsKCQkJCSgKCQkJCQluIDwgMEwgJiB7CgkJCQkJCWsuaXNJbnRlZ2VyVmFsdWVkTnVtYmVyCgkJCQkJfQoJCQkJKS5pZiB7CgkJCQkJKGsgPj0gMEwpLmlmIHsKCQkJCQkJKC0xTCBeIGspICogYmlub21pYWwoayAtIG4gLSAxTCwgaykKCQkJCQl9IHsKCQkJCQkJKC0xTCBeIChuIC0gaykpICogYmlub21pYWwoLWsgLSAxTCwgbiAtIGspCgkJCQkJfQoJCQkJfSB7CgkJCQkJKAoJCQkJCQluLmlzSW50ZWdlciAmIHsKCQkJCQkJCWsuaXNJbnRlZ2VyCgkJCQkJCX0KCQkJCQkpLmlmIHsKCQkJCQkJaW50ZWdlckJpbm9taWFsKG4sIGspCgkJCQkJfSB7CgkJCQkJCW4uYmlub21pYWxHYW1tYShrKQoJCQkJCX0KCQkJCX0KCQkJfQoJCX0KCX0=",
  function (_n, _k) {
    return _if_3(_isCollection_1(_k), function () {
      return _adaptToNumberAndApply_3(_k, _n, _binomial_2);
    }, function () {
      return _if_3(_isZero_1(_k), function () {
        return 1n;
      }, function () {
        return _if_3(
          _ampersand_2(_lessThanSign_2(_n, 0n), function () {
            return _isIntegerValuedNumber_1(_k);
          }),
          function () {
            return _if_3(_greaterThanSignEqualsSign_2(_k, 0n), function () {
              return _asterisk_2(
                _circumflexAccent_2(-1n, _k),
                _binomial_2(_hyphenMinus_2(_hyphenMinus_2(_k, _n), 1n), _k),
              );
            }, function () {
              return _asterisk_2(
                _circumflexAccent_2(-1n, _hyphenMinus_2(_n, _k)),
                _binomial_2(
                  _hyphenMinus_2(_negate_1(_k), 1n),
                  _hyphenMinus_2(_n, _k),
                ),
              );
            });
          },
          function () {
            return _if_3(
              _ampersand_2(_isInteger_1(_n), function () {
                return _isInteger_1(_k);
              }),
              function () {
                return _integerBinomial_2(_n, _k);
              },
              function () {
                return _binomialGamma_2(_n, _k);
              },
            );
          },
        );
      });
    });
  },
], [
  ["binomialGamma"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJay5pc0NvbGxlY3Rpb24uaWYgewoJCQlrLmNvbGxlY3QgeyA6bSB8CgkJCQliaW5vbWlhbEdhbW1hKG4sIG0pCgkJCX0KCQl9IHsKCQkJKGsgPSAwLjApLmlmIHsKCQkJCTEuMAoJCQl9IHsKCQkJCShuID0gMC4wKS5pZiB7CgkJCQkJay5waS5zaW4gLyBrLnBpCgkJCQl9IHsKCQkJCQl1bmNoZWNrZWRCaW5vbWlhbEdhbW1hKG4sIGspCgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_n, _k) {
    return _if_3(_isCollection_1(_k), function () {
      return _collect_2(_k, function (_m) {
        return _binomialGamma_2(_n, _m);
      });
    }, function () {
      return _if_3(_equalsSign_2(_k, 0.0), function () {
        return 1.0;
      }, function () {
        return _if_3(_equalsSign_2(_n, 0.0), function () {
          return _solidus_2(_sin_1(_pi_1(_k)), _pi_1(_k));
        }, function () {
          return _uncheckedBinomialGamma_2(_n, _k);
        });
      });
    });
  },
], [
  ["binomialPascal"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IGFuc3dlciA9IDFMOwoJCTBMLnRvRG8oYiAtIDFMKSB7IDppIHwKCQkJYW5zd2VyIDo9IGFuc3dlciAqIChhIC0gaSkgLyAoaSArIDFMKQoJCX07CgkJYW5zd2VyCgl9",
  function (_a, _b) {
    let _answer = 1n;
    _toDo_3(0n, _hyphenMinus_2(_b, 1n), function (_i) {
      return _answer = _solidus_2(
        _asterisk_2(_answer, _hyphenMinus_2(_a, _i)),
        _plusSign_2(_i, 1n),
      );
    });
    return _answer;
  },
], [
  ["trinomial"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbiA6PSBuLmludGVnZXJDaG9wKDFFLTE2KTsKCQkwTC50byhuKS5zdW0geyA6aSB8CgkJCWJpbm9taWFsKG4sIGkpCgkJCSoKCQkJYmlub21pYWwobiAtIGksIGsgLSAoMkwgKiBpKSkKCQl9Cgl9",
  function (_n, _k) {
    _n = _integerChop_2(_n, _times_2(1n, _power_2(10n, -16n)));
    return _sum_2(_to_2(0n, _n), function (_i) {
      return _asterisk_2(
        _binomial_2(_n, _i),
        _binomial_2(
          _hyphenMinus_2(_n, _i),
          _hyphenMinus_2(_k, _asterisk_2(2n, _i)),
        ),
      );
    });
  },
], [
  ["uncheckedBinomialGamma"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGEgPSAobiArIDEuMCkuZ2FtbWE7CgkJbGV0IGIgPSAoayArIDEuMCkuZ2FtbWE7CgkJbGV0IGMgPSAobiAtIGsgKyAxLjApLmdhbW1hOwoJCWEgLyAoYiAqIGMpCgl9",
  function (_n, _k) {
    let _a = _gamma_1(_plusSign_2(_n, 1.0));
    let _b = _gamma_1(_plusSign_2(_k, 1.0));
    let _c = _gamma_1(_plusSign_2(_hyphenMinus_2(_n, _k), 1.0));
    return _solidus_2(_a, _asterisk_2(_b, _c));
  },
]]);
_declareMethodList_3(["Complex"], "Binomial", [[
  ["binomial"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJYmlub21pYWxHYW1tYShuLCBrKQoJfQ==",
  function (_n, _k) {
    return _binomialGamma_2(_n, _k);
  },
]]);
_declareMethodList_3(["Integer"], "Binomial", [[
  ["bernoulliPolynomial"],
  ["n"],
  "eyA6biB8CgkJbGV0IGIgPSAobiArIDFMKS5iZXJub3VsbGlTZXF1ZW5jZTsKCQlsZXQgYyA9IDBMLnRvKG4pLmNvbGxlY3QgeyA6ayB8CgkJCWJpbm9taWFsKG4sIGspICogYltrICsgMUxdCgkJfTsKCQlVbml2YXJpYXRlUG9seW5vbWlhbChjLnJldmVyc2UpCgl9",
  function (_n) {
    let _b = _bernoulliSequence_1(_plusSign_2(_n, 1n));
    let _c = _collect_2(_to_2(0n, _n), function (_k) {
      return _asterisk_2(_binomial_2(_n, _k), _at_2(_b, _plusSign_2(_k, 1n)));
    });
    return _UnivariatePolynomial_1(_reverse_1(_c));
  },
], [
  ["bernoulliTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmIC0gMUw7CgkJMEwudG8obSkudHJpYW5ndWxhckFycmF5IHsgOm4gOmsgfAoJCQkwTC50byhrKS5jb2xsZWN0IHsgOnAgfAoJCQkJbi5iaW5vbWlhbChwKQoJCQl9LnN1bQoJCX0KCX0=",
  function (_self) {
    let _m = _hyphenMinus_2(_self, 1n);
    return _triangularArray_2(_to_2(0n, _m), function (_n, _k) {
      return _sum_1(_collect_2(_to_2(0n, _k), function (_p) {
        return _binomial_2(_n, _p);
      }));
    });
  },
], [
  ["catalanExpansion"],
  ["n"],
  "eyA6biB8CgkJKG4gPSAwTCkuaWYgewoJCQlbXQoJCX0gewoJCQlsZXQgbSA9IG47CgkJCWxldCBrID0gbi5jYXRhbGFuSW5kZXg7CgkJCWxldCBlID0gTGlzdChrLCAwTCk7CgkJCWsudG9CeURvKDFMLCAtMUwpIHsgOmogfAoJCQkJbGV0IGMgPSAwTDsKCQkJCXsgbSA+PSBqLmNhdGFsYW5OdW1iZXIgfS53aGlsZVRydWUgewoJCQkJCW0gOj0gbSAtIGouY2F0YWxhbk51bWJlcjsKCQkJCQljIDo9IGMgKyAxTAoJCQkJfTsKCQkJCWVbayAtIGogKyAxXSA6PSBjCgkJCX07CgkJCShlWzFMXSA9IDBMKS5pZlRydWUgewoJCQkJZSA6PSBlLmRyb3AoMUwpCgkJCX07CgkJCWUKCQl9Cgl9",
  function (_n) {
    return _if_3(_equalsSign_2(_n, 0n), function () {
      return [];
    }, function () {
      let _m = _n;
      let _k = _catalanIndex_1(_n);
      let _e = _List_2(_k, 0n);
      _toByDo_4(_k, 1n, -1n, function (_j) {
        let _c = 0n;
        _whileTrue_2(function () {
          return _greaterThanSignEqualsSign_2(_m, _catalanNumber_1(_j));
        }, function () {
          _m = _hyphenMinus_2(_m, _catalanNumber_1(_j));
          return _c = _plusSign_2(_c, 1n);
        });
        return _putInPlace_3(_e, _plusSign_2(_hyphenMinus_2(_k, _j), 1n), _c);
      });
      _ifTrue_2(_equalsSign_2(_at_2(_e, 1n), 0n), function () {
        return _e = _drop_2(_e, 1n);
      });
      return _e;
    });
  },
], [
  ["catalanIndex"],
  ["n"],
  "eyA6biB8CgkJbGV0IGkgPSAwTDsKCQl7CgkJCWkuY2F0YWxhbk51bWJlciA8PSBuCgkJfS53aGlsZVRydWUgewoJCQlpIDo9IGkgKyAxTAoJCX07CgkJaQoJfQ==",
  function (_n) {
    let _i = 0n;
    _whileTrue_2(function () {
      return _lessThanSignEqualsSign_2(_catalanNumber_1(_i), _n);
    }, function () {
      return _i = _plusSign_2(_i, 1n);
    });
    return _i;
  },
], [
  ["catalanNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJKCgxTCAvIChzZWxmICsgMUwpKSAqICgyTCAqIHNlbGYpLmJpbm9taWFsKHNlbGYpKS5yb3VuZAoJfQ==",
  function (_self) {
    return _round_1(
      _asterisk_2(
        _solidus_2(1n, _plusSign_2(_self, 1n)),
        _binomial_2(_asterisk_2(2n, _self), _self),
      ),
    );
  },
], [
  ["catalanRank"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuLmludGVnZXJMZW5ndGgoMkwpIC8vIDJMOwoJCWxldCBhID0gbi5pbnRlZ2VyRGlnaXRzKDJMKS5yZXZlcnNlLmZyb21EaWdpdHMoMkwpOwoJCWxldCB5ID0gMEw7CgkJbGV0IHQgPSAxTDsKCQkxTC50b0RvKDJMICogbSAtIDFMKSB7IDp4IHwKCQkJbGV0IHUgPSAyTCAqIG0gLSB4OwoJCQlsZXQgdiA9IG0gLSAoKHggKyB5ICsgMUwpIC8vIDJMKTsKCQkJbGV0IG1uID0gYmlub21pYWwodSwgdikgLSBiaW5vbWlhbCh1LCB2IC0gMUwpOwoJCQl0IDo9IHQgKyAobW4gKiAoMUwgLSAoYSAlIDJMKSkpOwoJCQl5IDo9IHkgLSAoLTFMIF4gYSk7CgkJCWEgOj0gYSAvLyAyTAoJCX07CgkJMEwudG8obSkuY29sbGVjdCgKCQkJY2F0YWxhbk51bWJlci8xCgkJKS5zdW0gLSB0Cgl9",
  function (_n) {
    let _m = _solidusSolidus_2(_integerLength_2(_n, 2n), 2n);
    let _a = _fromDigits_2(_reverse_1(_integerDigits_2(_n, 2n)), 2n);
    let _y = 0n;
    let _t = 1n;
    _toDo_3(1n, _hyphenMinus_2(_asterisk_2(2n, _m), 1n), function (_x) {
      let _u = _hyphenMinus_2(_asterisk_2(2n, _m), _x);
      let _v = _hyphenMinus_2(
        _m,
        _solidusSolidus_2(_plusSign_2(_plusSign_2(_x, _y), 1n), 2n),
      );
      let _mn = _hyphenMinus_2(
        _binomial_2(_u, _v),
        _binomial_2(_u, _hyphenMinus_2(_v, 1n)),
      );
      _t = _plusSign_2(
        _t,
        _asterisk_2(_mn, _hyphenMinus_2(1n, _percentSign_2(_a, 2n))),
      );
      _y = _hyphenMinus_2(_y, _circumflexAccent_2(-1n, _a));
      return _a = _solidusSolidus_2(_a, 2n);
    });
    return _hyphenMinus_2(
      _sum_1(_collect_2(_to_2(0n, _m), _catalanNumber_1)),
      _t,
    );
  },
], [
  ["catalanRestrictedGrowthString"],
  ["z"],
  "eyA6eiB8CgkJKHogPSAwTCkuaWYgewoJCQlbMExdCgkJfSB7CgkJCWxldCB0ID0geyA6aiA6ayB8CgkJCQlsZXQgYSA9IChrICsgaikuISAqIChrIC0gaiArIDFMKTsKCQkJCWxldCBiID0gai4hICogKGsgKyAxTCkuITsKCQkJCWEgLyBiCgkJCX07CgkJCWxldCBrID0gMkw7CgkJCWxldCBpID0gMEw7CgkJCXsKCQkJCXogPj0gdChpLCBpICsgMUwpCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWkgOj0gaSArIDFMCgkJCX07CgkJCWxldCBkID0gTGlzdChpLCAwTCk7CgkJCWRbMV0gOj0gMUw7CgkJCWxldCB4ID0geiAtIHQoaSAtIDFMLCBpKTsKCQkJbGV0IG0gPSBpIC0gMUw7CgkJCXsKCQkJCXggPiAwTAoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlsZXQgdyA9IDBMOwoJCQkJbGV0IHMgPSAwTDsKCQkJCWxldCBwID0gMEw7CgkJCQl7CgkJCQkJdyA8PSB4CgkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJcCA6PSB3OwoJCQkJCXcgOj0gdyArIHQobSAtIDFMLCBtICsgcyk7CgkJCQkJcyA6PSBzICsgMUwKCQkJCX07CgkJCQlkW2tdIDo9IHMgLSAxTDsKCQkJCW0gOj0gbSAtIDFMOwoJCQkJayA6PSBrICsgMUw7CgkJCQl4IDo9IHggLSBwCgkJCX07CgkJCWQKCQl9Cgl9",
  function (_z) {
    return _if_3(_equalsSign_2(_z, 0n), function () {
      return [0n];
    }, function () {
      let _t_2 = function (_j, _k) {
        let _a = _asterisk_2(
          _exclamationMark_1(_plusSign_2(_k, _j)),
          _plusSign_2(_hyphenMinus_2(_k, _j), 1n),
        );
        let _b = _asterisk_2(
          _exclamationMark_1(_j),
          _exclamationMark_1(_plusSign_2(_k, 1n)),
        );
        return _solidus_2(_a, _b);
      };
      sl.splArityCheck(
        _t_2,
        2,
        "Initializer: _t_2",
      );
      let _k = 2n;
      let _i = 0n;
      _whileTrue_2(function () {
        return _greaterThanSignEqualsSign_2(_z, _t_2(_i, _plusSign_2(_i, 1n)));
      }, function () {
        return _i = _plusSign_2(_i, 1n);
      });
      let _d = _List_2(_i, 0n);
      _putInPlace_3(_d, 1n, 1n);
      let _x = _hyphenMinus_2(_z, _t_2(_hyphenMinus_2(_i, 1n), _i));
      let _m = _hyphenMinus_2(_i, 1n);
      _whileTrue_2(function () {
        return _greaterThanSign_2(_x, 0n);
      }, function () {
        let _w = 0n;
        let _s = 0n;
        let _p = 0n;
        _whileTrue_2(function () {
          return _lessThanSignEqualsSign_2(_w, _x);
        }, function () {
          _p = _w;
          _w = _plusSign_2(
            _w,
            _t_2(_hyphenMinus_2(_m, 1n), _plusSign_2(_m, _s)),
          );
          return _s = _plusSign_2(_s, 1n);
        });
        _putInPlace_3(_d, _k, _hyphenMinus_2(_s, 1n));
        _m = _hyphenMinus_2(_m, 1n);
        _k = _plusSign_2(_k, 1n);
        return _x = _hyphenMinus_2(_x, _p);
      });
      return _d;
    });
  },
], [
  ["catalanTriangle"],
  ["r"],
  "eyA6ciB8CgkJeyA6eCB8CgkJCWxldCB5ID0geC5hY2N1bXVsYXRlOwoJCQl5ICsrIFt5Lmxhc3RdCgkJfS5uZXN0TGlzdChbMUxdLCByKQoJfQ==",
  function (_r) {
    return _nestList_3(
      function (_x) {
        let _y = _accumulate_1(_x);
        return _plusSignPlusSign_2(_y, [_last_1(_y)]);
      },
      [1n],
      _r,
    );
  },
], [
  ["catalanTriangle"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKChuIC0gayArIDFMKSAvIChuICsgMUwpKSAqIChuICsgaykuYmlub21pYWwoaykKCX0=",
  function (_n, _k) {
    return _asterisk_2(
      _solidus_2(_plusSign_2(_hyphenMinus_2(_n, _k), 1n), _plusSign_2(_n, 1n)),
      _binomial_2(_plusSign_2(_n, _k), _k),
    );
  },
], [
  ["catalanUnrank"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuICsgMUw7CgkJbGV0IHUgPSBzeXN0ZW0uY2F0YWxhblVucmFua1RhYmxlRXh0ZW5kVG8obSk7CgkJdVsndGFibGUnXS5hdChtKQoJfQ==",
  function (_n) {
    let _m = _plusSign_2(_n, 1n);
    let _u = _catalanUnrankTableExtendTo_2(_system, _m);
    return _at_2(_at_2(_u, "table"), _m);
  },
], [
  ["centeredHexagonalNumber"],
  ["n"],
  "eyA6biB8CgkJKDNMICogbi5zcXVhcmUpIC0gKDNMICogbikgKyAxTAoJfQ==",
  function (_n) {
    return _plusSign_2(
      _hyphenMinus_2(_asterisk_2(3n, _square_1(_n)), _asterisk_2(3n, _n)),
      1n,
    );
  },
], [
  ["centeredPolygonalNumber"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJKCgoayAqIG4pIC8gMkwpICogKG4gLSAxTCkgKyAxTCkuZmxvb3IKCX0=",
  function (_k, _n) {
    return _floor_1(
      _plusSign_2(
        _asterisk_2(
          _solidus_2(_asterisk_2(_k, _n), 2n),
          _hyphenMinus_2(_n, 1n),
        ),
        1n,
      ),
    );
  },
], [
  ["choose"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKGsgPiBuKS5pZiB7CgkJCTBMCgkJfSB7CgkJCW4uaW50ZWdlckJpbm9taWFsKGspCgkJfQoJfQ==",
  function (_n, _k) {
    return _if_3(_greaterThanSign_2(_k, _n), function () {
      return 0n;
    }, function () {
      return _integerBinomial_2(_n, _k);
    });
  },
], [
  ["delannoyNumber"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJMEwudG8obS5taW4obikpLmNvbGxlY3QgeyA6ayB8CgkJCShtICsgbiAtIGspLmludGVnZXJCaW5vbWlhbChtKSAqIG0uaW50ZWdlckJpbm9taWFsKGspCgkJfS5zdW0KCX0=",
  function (_m, _n) {
    return _sum_1(_collect_2(_to_2(0n, _min_2(_m, _n)), function (_k) {
      return _asterisk_2(
        _integerBinomial_2(_hyphenMinus_2(_plusSign_2(_m, _n), _k), _m),
        _integerBinomial_2(_m, _k),
      );
    }));
  },
], [
  ["delannoySequence"],
  ["k"],
  "eyA6ayB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWsuYW50aWRpYWdvbmFsSW5kaWNlc0RvIHsgOm0gOm4gfAoJCQlhbnN3ZXIuYWRkISgKCQkJCWRlbGFubm95TnVtYmVyKG0gLSAxTCwgbiAtIDFMKQoJCQkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_k) {
    let _answer = [];
    _antidiagonalIndicesDo_2(_k, function (_m, _n) {
      return _addInPlace_2(
        _answer,
        _delannoyNumber_2(_hyphenMinus_2(_m, 1n), _hyphenMinus_2(_n, 1n)),
      );
    });
    return _answer;
  },
], [
  ["eulerNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc09kZC5pZiB7CgkJCTBMCgkJfSB7CgkJCWxldCBmLzEgPSB7IDptIHwKCQkJCWxldCBuID0gbSAvLyAyTDsKCQkJCW4uaXNaZXJvLmlmIHsKCQkJCQkxTAoJCQkJfSB7CgkJCQkJMUwudG9Db2xsZWN0KG4pIHsgOmsgfAoJCQkJCQlpbnRlZ2VyQmlub21pYWwoMkwgKiBuLCAyTCAqIGspICogZigyTCAqIChuIC0gaykpCgkJCQkJfS5zdW0ubmVnYXRlCgkJCQl9CgkJCX0ubWVtb2l6ZSh0cnVlKTsKCQkJZihzZWxmKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isOdd_1(_self), function () {
      return 0n;
    }, function () {
      let _f_1 = _memoize_2(function (_m) {
        let _n = _solidusSolidus_2(_m, 2n);
        return _if_3(_isZero_1(_n), function () {
          return 1n;
        }, function () {
          return _negate_1(_sum_1(_toCollect_3(1n, _n, function (_k) {
            return _asterisk_2(
              _integerBinomial_2(_asterisk_2(2n, _n), _asterisk_2(2n, _k)),
              _f_1(_asterisk_2(2n, _hyphenMinus_2(_n, _k))),
            );
          })));
        });
      }, true);
      sl.splArityCheck(
        _f_1,
        1,
        "Initializer: _f_1",
      );
      return _f_1(_self);
    });
  },
], [
  ["generalisedCatalanNumber"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEvMSA9IHsgOm4gfAoJCQkobiA9IDBMKS5pZiB7CgkJCQkxTAoJCQl9IHsKCQkJCWEobiAtIDFMKSArIFJhbmdlKDJMLCBuIC0gMiwgMUwpLnN1bSB7IDprIHwKCQkJCQlhKGspICogYShuIC0gMkwgLSBrKQoJCQkJfQoJCQl9CgkJfS5tZW1vaXplKHRydWUpOwoJCWEobikKCX0=",
  function (_n) {
    let _a_1 = _memoize_2(function (_n) {
      return _if_3(_equalsSign_2(_n, 0n), function () {
        return 1n;
      }, function () {
        return _plusSign_2(
          _a_1(_hyphenMinus_2(_n, 1n)),
          _sum_2(_Range_3(2n, _hyphenMinus_2(_n, 2n), 1n), function (_k) {
            return _asterisk_2(
              _a_1(_k),
              _a_1(_hyphenMinus_2(_hyphenMinus_2(_n, 2n), _k)),
            );
          }),
        );
      });
    }, true);
    sl.splArityCheck(
      _a_1,
      1,
      "Initializer: _a_1",
    );
    return _a_1(_n);
  },
], [
  ["generalisedPentagonalNumbers"],
  ["n"],
  "eyA6biB8CgkJbGluZWFyUmVjdXJyZW5jZShbMSAyIC0yIC0xIDFdLCBbMCAxIDIgNSA3XSwgbikKCX0=",
  function (_n) {
    return _linearRecurrence_3(
      [1n, 2n, -2n, -1n, 1n],
      [0n, 1n, 2n, 5n, 7n],
      _n,
    );
  },
], [
  ["hexagonalNumber"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSAyTCAqIG47CgkJKG0gKiAobSAtIDFMKSkgLyAyTAoJfQ==",
  function (_n) {
    let _m = _asterisk_2(2n, _n);
    return _solidus_2(_asterisk_2(_m, _hyphenMinus_2(_m, 1n)), 2n);
  },
], [
  ["integerBinomial"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJay5pc0NvbGxlY3Rpb24uaWYgewoJCQlrLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlpbnRlZ2VyQmlub21pYWwobiwgZWFjaCkKCQkJfQoJCX0gewoJCQlbCgkJCQl7IG4gPSBrIH0gLT4geyAxTCB9LAoJCQkJeyBrID0gMUwgfSAtPiB7IG4gfSwKCQkJCXsgbiA9IChrICsgMUwpIH0gLT4geyBuIH0sCgkJCQl7IG4gPCBrIH0gLT4geyAwTCB9LAoJCQkJeyBrIDwgMEwgfSAtPiB7IDBMIH0sCgkJCQl7IHRydWUgfSAtPiB7IHVuY2hlY2tlZEludGVnZXJCaW5vbWlhbChuLCBrKSB9CgkJCV0ud2hpY2gKCQl9Cgl9",
  function (_n, _k) {
    return _if_3(_isCollection_1(_k), function () {
      return _collect_2(_k, function (_each) {
        return _integerBinomial_2(_n, _each);
      });
    }, function () {
      return _which_1([
        _hyphenMinusGreaterThanSign_2(function () {
          return _equalsSign_2(_n, _k);
        }, function () {
          return 1n;
        }),
        _hyphenMinusGreaterThanSign_2(function () {
          return _equalsSign_2(_k, 1n);
        }, function () {
          return _n;
        }),
        _hyphenMinusGreaterThanSign_2(function () {
          return _equalsSign_2(_n, _plusSign_2(_k, 1n));
        }, function () {
          return _n;
        }),
        _hyphenMinusGreaterThanSign_2(function () {
          return _lessThanSign_2(_n, _k);
        }, function () {
          return 0n;
        }),
        _hyphenMinusGreaterThanSign_2(function () {
          return _lessThanSign_2(_k, 0n);
        }, function () {
          return 0n;
        }),
        _hyphenMinusGreaterThanSign_2(function () {
          return true;
        }, function () {
          return _uncheckedIntegerBinomial_2(_n, _k);
        }),
      ]);
    });
  },
], [
  ["inverseTriangularNumber"],
  ["n"],
  "eyA6biB8CgkJKCgoMUwgKyAoOEwgKiBuKSkuc3FydCAtIDEpIC8gMkwpLmZsb29yCgl9",
  function (_n) {
    return _floor_1(
      _solidus_2(
        _hyphenMinus_2(_sqrt_1(_plusSign_2(1n, _asterisk_2(8n, _n))), 1n),
        2n,
      ),
    );
  },
], [
  ["lahNumber"],
  ["n", "k", "s"],
  "eyA6biA6ayA6cyB8CgkJcy5jYXNlT2YoCgkJCVsKCQkJCSdVbnNpZ25lZCcgLT4gewoJCQkJCWxhaE51bWJlcihuLCBrKQoJCQkJfSwKCQkJCSdTaWduZWQnIC0+IHsKCQkJCQkoLTEgXiBuKSAqIGxhaE51bWJlcihuLCBrKQoJCQkJfQoJCQldCgkJKQoJfQ==",
  function (_n, _k, _s) {
    return _caseOf_2(_s, [
      _hyphenMinusGreaterThanSign_2("Unsigned", function () {
        return _lahNumber_2(_n, _k);
      }),
      _hyphenMinusGreaterThanSign_2("Signed", function () {
        return _asterisk_2(_circumflexAccent_2(-1n, _n), _lahNumber_2(_n, _k));
      }),
    ]);
  },
], [
  ["lahNumber"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJYmlub21pYWwobiwgaykgKiBmYWN0b3JpYWxQb3dlcihuIC0gMSwgbiAtIGspCgl9",
  function (_n, _k) {
    return _asterisk_2(
      _binomial_2(_n, _k),
      _factorialPower_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_n, _k)),
    );
  },
], [
  ["lassalleNumber"],
  ["m"],
  "eyA6bSB8CgkJbGV0IGEgPSBMaXN0KG0sIG0ub25lKTsKCQkyTC50b0RvKG0pIHsgOm4gfAoJCQlsZXQgeiA9IDFMLnRvKG4gLSAxTCkuY29sbGVjdCB7IDpqIHwKCQkJCSgtMUwgXiBqKQoJCQkJKiAoMkwgKiBuIC0gMUwpLmJpbm9taWFsKDJMICogaiAtIDFMKQoJCQkJKiBhW2pdCgkJCQkqIChuIC0gaikuY2F0YWxhbk51bWJlcgoJCQl9LnN1bTsKCQkJYVtuXSA6PSAtMUwgXiAobiAtIDFMKSAqIChuLmNhdGFsYW5OdW1iZXIgKyB6KQoJCX07CgkJYVttXQoJfQ==",
  function (_m) {
    let _a = _List_2(_m, _one_1(_m));
    _toDo_3(2n, _m, function (_n) {
      let _z = _sum_1(
        _collect_2(_to_2(1n, _hyphenMinus_2(_n, 1n)), function (_j) {
          return _asterisk_2(
            _asterisk_2(
              _asterisk_2(
                _circumflexAccent_2(-1n, _j),
                _binomial_2(
                  _hyphenMinus_2(_asterisk_2(2n, _n), 1n),
                  _hyphenMinus_2(_asterisk_2(2n, _j), 1n),
                ),
              ),
              _at_2(_a, _j),
            ),
            _catalanNumber_1(_hyphenMinus_2(_n, _j)),
          );
        }),
      );
      return _putInPlace_3(
        _a,
        _n,
        _asterisk_2(
          _circumflexAccent_2(-1n, _hyphenMinus_2(_n, 1n)),
          _plusSign_2(_catalanNumber_1(_n), _z),
        ),
      );
    });
    return _at_2(_a, _m);
  },
], [
  ["leibnizHarmonicTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG8oc2VsZikudHJpYW5ndWxhckFycmF5IHsgOm4gOmsgfAoJCQlGcmFjdGlvbigxLCBuLmJpbm9taWFsKGspICogaykKCQl9Cgl9",
  function (_self) {
    return _triangularArray_2(_to_2(1n, _self), function (_n, _k) {
      return _Fraction_2(1n, _asterisk_2(_binomial_2(_n, _k), _k));
    });
  },
], [
  ["lobbNumber"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbS5pc0JldHdlZW4oMEwsIG4pLmlmIHsKCQkJKCgyTCAqIG4pLmJpbm9taWFsKG0gKyBuKSAqICgyTCAqIG0gKyAxTCkpIC8vIChtICsgbiArIDFMKQoJCX0gewoJCQknbG9iYk51bWJlcjogZG9tYWluIGVycm9yJy5lcnJvcgoJCX0KCX0=",
  function (_m, _n) {
    return _if_3(_isBetween_3(_m, 0n, _n), function () {
      return _solidusSolidus_2(
        _asterisk_2(
          _binomial_2(_asterisk_2(2n, _n), _plusSign_2(_m, _n)),
          _plusSign_2(_asterisk_2(2n, _m), 1n),
        ),
        _plusSign_2(_plusSign_2(_m, _n), 1n),
      );
    }, function () {
      return _error_1("lobbNumber: domain error");
    });
  },
], [
  ["mersenneNumber"],
  ["n"],
  "eyA6biB8CgkJKDJMIF4gbikgLSAxTAoJfQ==",
  function (_n) {
    return _hyphenMinus_2(_circumflexAccent_2(2n, _n), 1n);
  },
], [
  ["multichoose"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJW24gLSAxTCwga10ubXVsdGlub21pYWwKCX0=",
  function (_n, _k) {
    return _multinomial_1([_hyphenMinus_2(_n, 1n), _k]);
  },
], [
  ["narayanaNumber"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJay5pc0JldHdlZW4oMUwsIG4pLmlmIHsKCQkJbi5iaW5vbWlhbChrKSAqIGJpbm9taWFsKG4sIGsgLSAxTCkgLy8gbgoJCX0gewoJCQknbmFyYXlhbmFOdW1iZXI6IGRvbWFpbiBlcnJvcicuZXJyb3IKCQl9Cgl9",
  function (_n, _k) {
    return _if_3(_isBetween_3(_k, 1n, _n), function () {
      return _solidusSolidus_2(
        _asterisk_2(
          _binomial_2(_n, _k),
          _binomial_2(_n, _hyphenMinus_2(_k, 1n)),
        ),
        _n,
      );
    }, function () {
      return _error_1("narayanaNumber: domain error");
    });
  },
], [
  ["orderedBellNumber"],
  ["n"],
  "eyA6biB8CgkJMEwudG8obikuc3VtIHsgOmsgfAoJCQlrLiEgKiBzdGlybGluZ1MyKG4sIGspCgkJfQoJfQ==",
  function (_n) {
    return _sum_2(_to_2(0n, _n), function (_k) {
      return _asterisk_2(_exclamationMark_1(_k), _stirlingS2_2(_n, _k));
    });
  },
], [
  ["pascalTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwudG8oc2VsZiAtIDFMKS50cmlhbmd1bGFyQXJyYXkoYmlub21pYWwvMikKCX0=",
  function (_self) {
    return _triangularArray_2(
      _to_2(0n, _hyphenMinus_2(_self, 1n)),
      _binomial_2,
    );
  },
], [
  ["pascalTriangle"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJMEwudG8obikudHJpYW5ndWxhckFycmF5IHsgOm4gOmsgfAoJCQkobiA9IGspLmlmIHsKCQkJCW0KCQkJfSB7CgkJCQluLmJpbm9taWFsKGspICogKDFMICsgKChtIC0gMUwpICogayAvIG4pKQoJCQl9CgkJfQoJfQ==",
  function (_n, _m) {
    return _triangularArray_2(_to_2(0n, _n), function (_n, _k) {
      return _if_3(_equalsSign_2(_n, _k), function () {
        return _m;
      }, function () {
        return _asterisk_2(
          _binomial_2(_n, _k),
          _plusSign_2(
            1n,
            _solidus_2(_asterisk_2(_hyphenMinus_2(_m, 1n), _k), _n),
          ),
        );
      });
    });
  },
], [
  ["pentagonalNumber"],
  ["n"],
  "eyA6biB8CgkJKDNMICogbi5zcXVhcmUgLSBuKSAvLyAyTAoJfQ==",
  function (_n) {
    return _solidusSolidus_2(
      _hyphenMinus_2(_asterisk_2(3n, _square_1(_n)), _n),
      2n,
    );
  },
], [
  ["pyramidalNumber"],
  ["r"],
  "eyA6ciB8CgkJeyA6biB8CgkJCSgoM0wgKiBuLnNxdWFyZSkgKyAobi5jdWJlICogKHIgLSAyTCkpIC0gKG4gKiAociAtIDVMKSkpIC8gNkwKCQl9Cgl9",
  function (_r) {
    return function (_n) {
      return _solidus_2(
        _hyphenMinus_2(
          _plusSign_2(
            _asterisk_2(3n, _square_1(_n)),
            _asterisk_2(_cube_1(_n), _hyphenMinus_2(_r, 2n)),
          ),
          _asterisk_2(_n, _hyphenMinus_2(_r, 5n)),
        ),
        6n,
      );
    };
  },
], [
  ["pyramidalNumber"],
  ["r", "n"],
  "eyA6ciA6biB8CgkJbGV0IGYvMSA9IHIucHlyYW1pZGFsTnVtYmVyOwoJCW4uaXNDb2xsZWN0aW9uLmlmIHsKCQkJbi5jb2xsZWN0KGYvMSkKCQl9IHsKCQkJZihuKQoJCX0KCX0=",
  function (_r, _n) {
    let _f_1 = _pyramidalNumber_1(_r);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _if_3(_isCollection_1(_n), function () {
      return _collect_2(_n, _f_1);
    }, function () {
      return _f_1(_n);
    });
  },
], [
  ["qBinomial"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJcUJpbm9taWFsQ3ljbG90b21pYyhuLCBtKQoJfQ==",
  function (_n, _m) {
    return _qBinomialCyclotomic_2(_n, _m);
  },
], [
  ["qBinomial"],
  ["n", "m", "q"],
  "eyA6biA6bSA6cSB8CgkJcUJpbm9taWFsKG4sIG0pLmF0KHEpCgl9",
  function (_n, _m, _q) {
    return _at_2(_qBinomial_2(_n, _m), _q);
  },
], [
  ["qBinomialCyclotomic"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJLyogaHR0cHM6Ly9hcm1pbnN0cmF1Yi5jb20vbWF0aC9xYmlub21pYWxzLW1tYSAqLwoJCShtID4gbikuaWYgewoJCQlQb2x5bm9taWFsKFtdKQoJCX0gewoJCQkobiA8IDJMKS5pZiB7CgkJCQlQb2x5bm9taWFsKFsxTF0pCgkJCX0gewoJCQkJMkwudG8obikucHJvZHVjdCB7IDpkIHwKCQkJCQlsZXQgYSA9IGZsb29yKG4gLyBkKTsKCQkJCQlsZXQgYiA9IGZsb29yKG0gLyBkKTsKCQkJCQlsZXQgYyA9IGZsb29yKChuIC0gbSkgLyBkKTsKCQkJCQkoYSA9IChiICsgYykpLmlmIHsKCQkJCQkJUG9seW5vbWlhbChbMUxdKQoJCQkJCX0gewoJCQkJCQljeWNsb3RvbWljKGQpCgkJCQkJfQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_n, _m) {
    return _if_3(_greaterThanSign_2(_m, _n), function () {
      return _Polynomial_1([]);
    }, function () {
      return _if_3(_lessThanSign_2(_n, 2n), function () {
        return _Polynomial_1([1n]);
      }, function () {
        return _product_2(_to_2(2n, _n), function (_d) {
          let _a = _floor_1(_solidus_2(_n, _d));
          let _b = _floor_1(_solidus_2(_m, _d));
          let _c = _floor_1(_solidus_2(_hyphenMinus_2(_n, _m), _d));
          return _if_3(_equalsSign_2(_a, _plusSign_2(_b, _c)), function () {
            return _Polynomial_1([1n]);
          }, function () {
            return _cyclotomic_1(_d);
          });
        });
      });
    });
  },
], [
  ["qBinomialDirect"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJbGV0IGEgPSAwTC50byhtIC0gMUwpLnByb2R1Y3QgeyA6aSB8CgkJCVBvbHlub21pYWwoCgkJCQlEaWN0aW9uYXJ5KAoJCQkJCVswTCAtPiAxTCwgKG4gLSBpKSAtPiAtMUxdCgkJCQkpCgkJCSkKCQl9OwoJCWxldCBiID0gMEwudG8obSAtIDFMKS5wcm9kdWN0IHsgOmkgfAoJCQlQb2x5bm9taWFsKAoJCQkJSW50ZWdlck1hcCgKCQkJCQlbMEwgLT4gMUwsIChpICsgMUwpIC0+IC0xTF0KCQkJCSkKCQkJKQoJCX07CgkJYS5wb2x5bm9taWFsUXVvdGllbnQoYikKCX0=",
  function (_n, _m) {
    let _a = _product_2(_to_2(0n, _hyphenMinus_2(_m, 1n)), function (_i) {
      return _Polynomial_1(
        _Dictionary_1([
          _hyphenMinusGreaterThanSign_2(0n, 1n),
          _hyphenMinusGreaterThanSign_2(_hyphenMinus_2(_n, _i), -1n),
        ]),
      );
    });
    let _b = _product_2(_to_2(0n, _hyphenMinus_2(_m, 1n)), function (_i) {
      return _Polynomial_1(
        _IntegerMap_1([
          _hyphenMinusGreaterThanSign_2(0n, 1n),
          _hyphenMinusGreaterThanSign_2(_plusSign_2(_i, 1n), -1n),
        ]),
      );
    });
    return _polynomialQuotient_2(_a, _b);
  },
], [
  ["qFactorial"],
  ["n"],
  "eyA6biB8CgkJLyogaHR0cHM6Ly9hcm1pbnN0cmF1Yi5jb20vbWF0aC9xYmlub21pYWxzLW1tYSAqLwoJCShuIDwgMkwpLmlmIHsKCQkJUG9seW5vbWlhbChbMUxdKQoJCX0gewoJCQkyTC50byhuKS5wcm9kdWN0IHsgOmQgfAoJCQkJZC5jeWNsb3RvbWljIF4gZmxvb3IobiAvIGQpCgkJCX0KCQl9Cgl9",
  function (_n) {
    return _if_3(_lessThanSign_2(_n, 2n), function () {
      return _Polynomial_1([1n]);
    }, function () {
      return _product_2(_to_2(2n, _n), function (_d) {
        return _circumflexAccent_2(
          _cyclotomic_1(_d),
          _floor_1(_solidus_2(_n, _d)),
        );
      });
    });
  },
], [
  ["qFactorial"],
  ["n", "q"],
  "eyA6biA6cSB8CgkJbi5xRmFjdG9yaWFsLmF0KHEpCgl9",
  function (_n, _q) {
    return _at_2(_qFactorial_1(_n), _q);
  },
], [
  ["rencontresNumber"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKG4gLSBrKS5zdWJmYWN0b3JpYWwgKiBuLmJpbm9taWFsKGspCgl9",
  function (_n, _k) {
    return _asterisk_2(
      _subfactorial_1(_hyphenMinus_2(_n, _k)),
      _binomial_2(_n, _k),
    );
  },
], [
  ["simplicialPolytopicNumber"],
  ["r", "n"],
  "eyA6ciA6biB8CgkJYmlub21pYWwobiArIChyIC0gMUwpLCByKQoJfQ==",
  function (_r, _n) {
    return _binomial_2(_plusSign_2(_n, _hyphenMinus_2(_r, 1n)), _r);
  },
], [
  ["subfactorial"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwudG8oc2VsZikuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5mYWN0b3JpYWwgKiAoLTFMIF4gKHNlbGYgLSBlYWNoKSkgKiBzZWxmLmJpbm9taWFsKGVhY2gpCgkJfS5zdW0KCX0=",
  function (_self) {
    return _sum_1(_collect_2(_to_2(0n, _self), function (_each) {
      return _asterisk_2(
        _asterisk_2(
          _factorial_1(_each),
          _circumflexAccent_2(-1n, _hyphenMinus_2(_self, _each)),
        ),
        _binomial_2(_self, _each),
      );
    }));
  },
], [
  ["superCatalanNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYvMSA9IHsgOm4gfAoJCQkobiA8PSAyTCkuaWYgewoJCQkJMUwKCQkJfSB7CgkJCQkoKDNMICogKDJMICogbiAtIDNMKSAqIGYobiAtIDFMKSkgLSAoKG4gLSAzTCkgKiBmKG4gLSAyTCkpKSAvLyBuCgkJCX0KCQl9Lm1lbW9pemUodHJ1ZSk7CgkJZihzZWxmKQoJfQ==",
  function (_self) {
    let _f_1 = _memoize_2(function (_n) {
      return _if_3(_lessThanSignEqualsSign_2(_n, 2n), function () {
        return 1n;
      }, function () {
        return _solidusSolidus_2(
          _hyphenMinus_2(
            _asterisk_2(
              _asterisk_2(3n, _hyphenMinus_2(_asterisk_2(2n, _n), 3n)),
              _f_1(_hyphenMinus_2(_n, 1n)),
            ),
            _asterisk_2(_hyphenMinus_2(_n, 3n), _f_1(_hyphenMinus_2(_n, 2n))),
          ),
          _n,
        );
      });
    }, true);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_self);
  },
], [
  ["tetrahedralNumber"],
  ["n"],
  "eyA6biB8CgkJMUwudG9Db2xsZWN0KG4pIHsgOmsgfAoJCQkoayAqIChrICsgMUwpKSAvLyAyTAoJCX0uc3VtCgl9",
  function (_n) {
    return _sum_1(_toCollect_3(1n, _n, function (_k) {
      return _solidusSolidus_2(_asterisk_2(_k, _plusSign_2(_k, 1n)), 2n);
    }));
  },
], [
  ["triangularNumber"],
  ["n"],
  "eyA6biB8CgkJKG4gKyAxTCkuaW50ZWdlckJpbm9taWFsKDJMKQoJfQ==",
  function (_n) {
    return _integerBinomial_2(_plusSign_2(_n, 1n), 2n);
  },
], [
  ["uncheckedIntegerBinomial"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IG51bWVyYXRvciA9IDFMOwoJCWxldCBkZW5vbWluYXRvciA9IDFMOwoJCW4udG9CeURvKGsubWF4KG4gLSBrKSArIDFMLCAtMUwpIHsgOmZhY3RvciB8CgkJCW51bWVyYXRvciA6PSBudW1lcmF0b3IgKiBmYWN0b3IKCQl9OwoJCTFMLnRvRG8oay5taW4obiAtIGspKSB7IDpmYWN0b3IgfAoJCQlkZW5vbWluYXRvciA6PSBkZW5vbWluYXRvciAqIGZhY3RvcgoJCX07CgkJbnVtZXJhdG9yIC8vIGRlbm9taW5hdG9yCgl9",
  function (_n, _k) {
    let _numerator = 1n;
    let _denominator = 1n;
    _toByDo_4(
      _n,
      _plusSign_2(_max_2(_k, _hyphenMinus_2(_n, _k)), 1n),
      -1n,
      function (_factor) {
        return _numerator = _asterisk_2(_numerator, _factor);
      },
    );
    _toDo_3(1n, _min_2(_k, _hyphenMinus_2(_n, _k)), function (_factor) {
      return _denominator = _asterisk_2(_denominator, _factor);
    });
    return _solidusSolidus_2(_numerator, _denominator);
  },
]]);
_declareMethodList_3(["Float", "Fraction", "Integer"], "Binomial", [[
  ["fussCatalanNumber"],
  ["p", "r", "m"],
  "eyA6cCA6ciA6bSB8CgkJbGV0IGEgPSAobSAqIHApICsgcjsKCQkociAvIGEpICogYmlub21pYWwoYSwgbSkKCX0=",
  function (_p, _r, _m) {
    let _a = _plusSign_2(_asterisk_2(_m, _p), _r);
    return _asterisk_2(_solidus_2(_r, _a), _binomial_2(_a, _m));
  },
], [
  ["fussCatalanNumber"],
  ["p", "r"],
  "eyA6cCA6ciB8CgkJeyA6bSB8CgkJCWZ1c3NDYXRhbGFuTnVtYmVyKHAsIHIsIG0pCgkJfQoJfQ==",
  function (_p, _r) {
    return function (_m) {
      return _fussCatalanNumber_3(_p, _r, _m);
    };
  },
]]);
_declareMethodList_3(["@Collection"], "Binomial", [[
  ["multinomial"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLnN1bTsKCQlhLmlzSW50ZWdlci5pZiB7CgkJCWEuZmFjdG9yaWFsIC8vIHNlbGYuZmFjdG9yaWFsLnByb2R1Y3QKCQl9IHsKCQkJKGEgKyAxKS5nYW1tYSAvIChzZWxmICsgMSkuZ2FtbWEucHJvZHVjdAoJCX0KCX0=",
  function (_self) {
    let _a = _sum_1(_self);
    return _if_3(_isInteger_1(_a), function () {
      return _solidusSolidus_2(
        _factorial_1(_a),
        _product_1(_factorial_1(_self)),
      );
    }, function () {
      return _solidus_2(
        _gamma_1(_plusSign_2(_a, 1n)),
        _product_1(_gamma_1(_plusSign_2(_self, 1n))),
      );
    });
  },
]]);
_declareMethodList_3(["Integer"], "Binomial", [[
  ["gouldsNumber"],
  ["n"],
  "eyA6biB8CgkJMEwudG8obikuY29sbGVjdCB7IDprIHwKCQkJYmlub21pYWwobiwgaykgJSAyTAoJCX0uc3VtCgl9",
  function (_n) {
    return _sum_1(_collect_2(_to_2(0n, _n), function (_k) {
      return _percentSign_2(_binomial_2(_n, _k), 2n);
    }));
  },
]]);
_declareMethodList_3(["System"], "Binomial", [[
  ["catalanUnrankTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2NhdGFsYW5VbnJhbmtUYWJsZScpIHsKCQkJKAoJCQkJdGFibGU6IDAudG8oOTk5KS5zZWxlY3QoaXNEeWNrV29yZC8xKSwKCQkJCWxpbWl0OiA5OTkKCQkJKQoJCX0KCX0=",
  function (_self) {
    return _cached_3(_self, "catalanUnrankTable", function () {
      return _Record_1([["table", _select_2(_to_2(0n, 999n), _isDyckWord_1)], [
        "limit",
        999n,
      ]]);
    });
  },
], [
  ["catalanUnrankTableExtendTo"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJbGV0IHUgPSBzZWxmLmNhdGFsYW5VbnJhbmtUYWJsZTsKCQlsZXQgdCA9IHVbJ3RhYmxlJ107CgkJeyBrID4gdC5zaXplIH0ud2hpbGVUcnVlIHsKCQkJbGV0IG0gPSB1WydsaW1pdCddOwoJCQkobSArIDEpLnRvRG8obSAqIDIpIHsgOmkgfAoJCQkJaS5pc0R5Y2tXb3JkLmlmVHJ1ZSB7CgkJCQkJdC5hZGQhKGkpCgkJCQl9CgkJCX07CgkJCXVbJ2xpbWl0J10gOj0gbSAqIDIKCQl9OwoJCXUKCX0=",
  function (_self, _k) {
    let _u = _catalanUnrankTable_1(_self);
    let _t = _at_2(_u, "table");
    _whileTrue_2(function () {
      return _greaterThanSign_2(_k, _size_1(_t));
    }, function () {
      let _m = _at_2(_u, "limit");
      _toDo_3(_plusSign_2(_m, 1n), _asterisk_2(_m, 2n), function (_i) {
        return _ifTrue_2(_isDyckWord_1(_i), function () {
          return _addInPlace_2(_t, _i);
        });
      });
      return _putInPlace_3(_u, "limit", _asterisk_2(_m, 2n));
    });
    return _u;
  },
]]);
