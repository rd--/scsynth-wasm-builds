_declareMethodList_3(["String"], "FractalCurve", [[
  ["simpleLindenmayerSystem"],
  ["stepLetters", "plusMinus", "rule", "initialCondition", "count"],
  "eyA6c3RlcExldHRlcnMgOnBsdXNNaW51cyA6cnVsZSA6aW5pdGlhbENvbmRpdGlvbiA6Y291bnQgfAoJCWxldCBhbmdsZSA9IDA7CgkJbGV0IGFuc3dlciA9IFtbMCAwXV07CgkJbGV0IGtlZXBMZXR0ZXJzID0gc3RlcExldHRlcnMgKysgJystJzsKCQlsZXQgW3BsdXNBbmdsZSwgbWludXNBbmdsZV0gPSBwbHVzTWludXM7CgkJKHJ1bGUgKysgWycrJyAtPiAnKycsICctJyAtPiAnLSddKQoJCS5NYXAKCQkuc3Vic3RpdHV0aW9uU3lzdGVtKGluaXRpYWxDb25kaXRpb24sIGNvdW50KQoJCS5sYXN0CgkJLnNlbGVjdCB7IDplYWNoIHwKCQkJa2VlcExldHRlcnMuaW5jbHVkZXMoZWFjaCkKCQl9LmNoYXJhY3RlcnMuZG8geyA6ZWFjaCB8CgkJCXN0ZXBMZXR0ZXJzLmluY2x1ZGVzKGVhY2gpLmlmIHsKCQkJCWFuc3dlci5hZGQhKGFuc3dlci5sYXN0ICsgYW5nbGUuYW5nbGVWZWN0b3IpCgkJCX0gewoJCQkJbGV0IGRlbHRhID0gKGVhY2ggPSAnKycpLmlmIHsKCQkJCQlwbHVzQW5nbGUKCQkJCX0gewoJCQkJCW1pbnVzQW5nbGUKCQkJCX07CgkJCQlhbmdsZSA6PSBhbmdsZSArIGRlbHRhCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(
    function (_stepLetters, _plusMinus, _rule, _initialCondition, _count) {
      /* Statements */
      let _angle = 0n;
      let _answer = [[0n, 0n]];
      let _keepLetters = _plusSignPlusSign_2(_stepLetters, "+-");
      let __SplVar1 = _assertIsOfSize_2(_plusMinus, 2n);
      let _plusAngle = _at_2(__SplVar1, 1n);
      let _minusAngle = _at_2(__SplVar1, 2n);
      _do_2(
        _characters_1(
          _select_2(
            _last_1(
              _substitutionSystem_3(
                _Map_1(
                  _plusSignPlusSign_2(_rule, [
                    _hyphenMinusGreaterThanSign_2("+", "+"),
                    _hyphenMinusGreaterThanSign_2("-", "-"),
                  ]),
                ),
                _initialCondition,
                _count,
              ),
            ),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _includes_2(_keepLetters, _each);
            }, ["each"]),
          ),
        ),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _if_3(
            _includes_2(_stepLetters, _each),
            sl.annotateFunction(function () {
              /* Statements */
              return _addInPlace_2(
                _answer,
                _plusSign_2(_last_1(_answer), _angleVector_1(_angle)),
              );
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              let _delta = _if_3(
                _equalsSign_2(_each, "+"),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusAngle;
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _minusAngle;
                }, []),
              );
              return _angle = _plusSign_2(_angle, _delta);
            }, []),
          );
        }, ["each"]),
      );
      return _answer;
    },
    ["stepLetters", "plusMinus", "rule", "initialCondition", "count"],
  ),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "FractalCurve", [[
  ["blancmangeCurve"],
  ["d"],
  "eyA6ZCB8CgkJbGV0IGsgPSAyTCBeIGQ7CgkJbGV0IGIgPSBMaXN0KGsgKyAxTCwgbmlsKTsKCQliWzBMICsgMUxdIDo9IDBMOwoJCWJbayArIDFMXSA6PSAwTDsKCQlkLnRvQnlEbygxTCwgLTFMKSB7IDpuIHwKCQkJMEwudG9CeURvKGsgLSAxTCwgMkwgXiBuKSB7IDptIHwKCQkJCWxldCBpID0gbSArICgyTCBeIChuIC0gMUwpKSArIDFMOwoJCQkJbGV0IGogPSBtICsgMUw7CgkJCQlsZXQgayA9IG0gKyAoMkwgXiBuKSArIDFMOwoJCQkJbGV0IGMgPSBiW2pdICsgYltrXTsKCQkJCWJbaV0gOj0gKDJMIF4gbikgKyAoYyAvLyAyTCkKCQkJfQoJCX07CgkJYgoJfQ==",
  sl.annotateFunction(function (_d) {
    /* Statements */
    let _k = _circumflexAccent_2(2n, _d);
    let _b = _List_2(_plusSign_2(_k, 1n), null);
    _putInPlace_3(_b, _plusSign_2(0n, 1n), 0n);
    _putInPlace_3(_b, _plusSign_2(_k, 1n), 0n);
    _toByDo_4(
      _d,
      1n,
      -1n,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _toByDo_4(
          0n,
          _hyphenMinus_2(_k, 1n),
          _circumflexAccent_2(2n, _n),
          sl.annotateFunction(function (_m) {
            /* Statements */
            let _i = _plusSign_2(
              _plusSign_2(_m, _circumflexAccent_2(2n, _hyphenMinus_2(_n, 1n))),
              1n,
            );
            let _j = _plusSign_2(_m, 1n);
            let _k = _plusSign_2(
              _plusSign_2(_m, _circumflexAccent_2(2n, _n)),
              1n,
            );
            let _c = _plusSign_2(_at_2(_b, _j), _at_2(_b, _k));
            return _putInPlace_3(
              _b,
              _i,
              _plusSign_2(
                _circumflexAccent_2(2n, _n),
                _solidusSolidus_2(_c, 2n),
              ),
            );
          }, ["m"]),
        );
      }, ["n"]),
    );
    return _b;
  }, ["d"]),
], [
  ["cantorDust"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQkwTCAtPiBbMEwgMEwgMEw7IDBMIDBMIDBMOyAwTCAwTCAwTF0sCgkJCTFMIC0+IFsxTCAwTCAxTDsgMEwgMEwgMEw7IDFMIDBMIDFMXQoJCV0KCQkuc3Vic3RpdHV0aW9uU3lzdGVtKFtbMUxdXSwgc2VsZikKCQkubGFzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(
      _substitutionSystem_3(
        [
          _hyphenMinusGreaterThanSign_2(0n, [[0n, 0n, 0n], [0n, 0n, 0n], [
            0n,
            0n,
            0n,
          ]]),
          _hyphenMinusGreaterThanSign_2(1n, [[1n, 0n, 1n], [0n, 0n, 0n], [
            1n,
            0n,
            1n,
          ]]),
        ],
        [[1n]],
        _self,
      ),
    );
  }, ["self"]),
], [
  ["dragonCurve", "heighwayDragonCurve"],
  ["self", "method"],
  "eyA6c2VsZiA6bWV0aG9kIHwKCQltZXRob2QuY2FzZU9mKAoJCQlbCgkJCQknQScgLT4gewoJCQkJCSdGJy5zaW1wbGVMaW5kZW5tYXllclN5c3RlbSgKCQkJCQkJWzEvMi5waSwgLTEvMi5waV0sCgkJCQkJCVsKCQkJCQkJCSdGJyAtPiAnRicsCgkJCQkJCQknWCcgLT4gJ1grWUYrJywKCQkJCQkJCSdZJyAtPiAnLUZYLVknCgkJCQkJCV0sCgkJCQkJCSdGWCcsCgkJCQkJCXNlbGYKCQkJCQkpCgkJCQl9LAoJCQkJJ0InIC0+IHsKCQkJCQlsZXQgYSA9IHsgOnggfAoJCQkJCQl4ICsrIHguaS5yZXZlcnNlCgkJCQkJfS5pdGVyYXRlKFsxLjBdLCBzZWxmKTsKCQkJCQkoWzAuMF0gKysgYS5wcmVmaXhTdW0pLnJlYWxJbWFnaW5hcnkKCQkJCX0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
            [
              _hyphenMinusGreaterThanSign_2("F", "F"),
              _hyphenMinusGreaterThanSign_2("X", "X+YF+"),
              _hyphenMinusGreaterThanSign_2("Y", "-FX-Y"),
            ],
            "FX",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _a = _iterate_3(
            sl.annotateFunction(function (_x) {
              /* Statements */
              return _plusSignPlusSign_2(_x, _reverse_1(_i_1(_x)));
            }, ["x"]),
            [1.0],
            _self,
          );
          return _realImaginary_1(_plusSignPlusSign_2([0.0], _prefixSum_1(_a)));
        }, []),
      ),
    ]);
  }, ["self", "method"]),
], [
  ["fibonacciCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBbMC4wLCAwLjBdOwoJCWxldCBhbnN3ZXIgPSBbcF07CgkJbGV0IHRoZXRhID0gMS8yLnBpOwoJCTFMLnRvRG8oc2VsZikgeyA6biB8CgkJCWxldCBtID0gbi5maWJvbmFjY2lXb3JkOwoJCQlwIDo9IHAgKyB0aGV0YS5hbmdsZVZlY3RvcjsKCQkJYW5zd2VyLmFkZCEocCk7CgkJCShtID0gMEwpLmlmVHJ1ZSB7CgkJCQlsZXQgZGVsdGEgPSBuLmlzRXZlbi5pZiB7IC0xLzIucGkgfSB7IDEvMi5waSB9OwoJCQkJdGhldGEgOj0gdGhldGEgKyBkZWx0YQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = [0.0, 0.0];
    let _answer = [_p];
    let _theta = _pi_1(_Fraction_2(1n, 2n));
    _toDo_3(
      1n,
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _m = _fibonacciWord_1(_n);
        _p = _plusSign_2(_p, _angleVector_1(_theta));
        _addInPlace_2(_answer, _p);
        return _ifTrue_2(
          _equalsSign_2(_m, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            let _delta = _if_3(
              _isEven_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return _pi_1(_Fraction_2(-1n, 2n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _pi_1(_Fraction_2(1n, 2n));
              }, []),
            );
            return _theta = _plusSign_2(_theta, _delta);
          }, []),
        );
      }, ["n"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["fibonacciWordFractal"],
  ["n", "theta"],
  "eyA6biA6dGhldGEgfAoJCWxldCB0ID0gOTAuZGVncmVlOwoJCTEudG9Db2xsZWN0KG4pIHsgOmsgfAoJCQlsZXQgdyA9IGsuZmlib25hY2NpV29yZDsKCQkJKHcgPSAwKS5pZiB7CgkJCQlrLmlzRXZlbi5pZiB7IC10IH0geyB0IH0KCQkJfSB7CgkJCQkwCgkJCX0KCQl9LmFuZ2xlUGF0aChbMV0sIFswIDBdLCAtdCArIHRoZXRhKS5yb3VuZAoJfQ==",
  sl.annotateFunction(function (_n, _theta) {
    /* Statements */
    let _t = _degree_1(90n);
    return _round_1(
      _anglePath_4(
        _toCollect_3(
          1n,
          _n,
          sl.annotateFunction(function (_k) {
            /* Statements */
            let _w = _fibonacciWord_1(_k);
            return _if_3(
              _equalsSign_2(_w, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isEven_1(_k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _negate_1(_t);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _t;
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
            );
          }, ["k"]),
        ),
        [1n],
        [0n, 0n],
        _plusSign_2(_negate_1(_t), _theta),
      ),
    );
  }, ["n", "theta"]),
], [
  ["gosperCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0FCJy5zaW1wbGVMaW5kZW5tYXllclN5c3RlbSgKCQkJWzEvMy5waSAtMS8zLnBpXSwKCQkJWwoJCQkJJ0EnIC0+ICdBLUItLUIrQSsrQUErQi0nLAoJCQkJJ0InIC0+ICcrQS1CQi0tQi1BKytBK0InCgkJCV0sCgkJCSdBJywKCQkJc2VsZgoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "AB",
      [_pi_1(_Fraction_2(1n, 3n)), _pi_1(_Fraction_2(-1n, 3n))],
      [
        _hyphenMinusGreaterThanSign_2("A", "A-B--B+A++AA+B-"),
        _hyphenMinusGreaterThanSign_2("B", "+A-BB--B-A++A+B"),
      ],
      "A",
      _self,
    );
  }, ["self"]),
], [
  ["hafermanCarpet"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQkwIC0+IFsxIDEgMTsgMSAxIDE7IDEgMSAxXSwKCQkJMSAtPiBbMSAwIDE7IDAgMSAwOyAxIDAgMV0KCQldCgkJLnN1YnN0aXR1dGlvblN5c3RlbShbWzFdXSwgc2VsZikKCQkubGFzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(
      _substitutionSystem_3(
        [
          _hyphenMinusGreaterThanSign_2(0n, [[1n, 1n, 1n], [1n, 1n, 1n], [
            1n,
            1n,
            1n,
          ]]),
          _hyphenMinusGreaterThanSign_2(1n, [[1n, 0n, 1n], [0n, 1n, 0n], [
            1n,
            0n,
            1n,
          ]]),
        ],
        [[1n]],
        _self,
      ),
    );
  }, ["self"]),
], [
  ["hilbertCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0YnLnNpbXBsZUxpbmRlbm1heWVyU3lzdGVtKAoJCQlbMS8yLnBpIC0xLzIucGldLAoJCQlbCgkJCQknQScgLT4gJytCRi1BRkEtRkIrJywKCQkJCSdCJyAtPiAnLUFGK0JGQitGQS0nLAoJCQkJJ0YnIC0+ICdGJwoJCQldLAoJCQknQScsCgkJCXNlbGYKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
      [
        _hyphenMinusGreaterThanSign_2("A", "+BF-AFA-FB+"),
        _hyphenMinusGreaterThanSign_2("B", "-AF+BFB+FA-"),
        _hyphenMinusGreaterThanSign_2("F", "F"),
      ],
      "A",
      _self,
    );
  }, ["self"]),
], [
  ["kochCurve"],
  ["self", "method"],
  "eyA6c2VsZiA6bWV0aG9kIHwKCQltZXRob2QuY2FzZU9mKAoJCQlbCgkJCQknQScgLT4gewoJCQkJCSdGJy5zaW1wbGVMaW5kZW5tYXllclN5c3RlbSgKCQkJCQkJWzEvMy5waSAtMS8zLnBpXSwKCQkJCQkJWwoJCQkJCQkJJ0YnIC0+ICdGK0YtLUYrRicKCQkJCQkJXSwKCQkJCQkJJ0YnLAoJCQkJCQlzZWxmCgkJCQkJKQoJCQkJfSwKCQkJCSdCJyAtPiB7CgkJCQkJbGV0IGggPSBbMSAwSjEgLTFKMSAtMSAwSi0xIDFKLTFdOwoJCQkJCWxldCB6ID0gMDsKCQkJCQlsZXQgYSA9IFt6XTsKCQkJCQkwLnRvRG8oc2VsZiAtIDEpIHsgOm4gfAoJCQkJCQlsZXQgcSA9IG4uaW50ZWdlckRpZ2l0cyg0KTsKCQkJCQkJbGV0IHIgPSBxLnNpemU7CgkJCQkJCWxldCBkID0gMS50byhyKS5zdW0geyA6ayB8CgkJCQkJCQkocVtrXSA9IDEpLmlmIHsKCQkJCQkJCQkxCgkJCQkJCQl9IHsKCQkJCQkJCQkocVtrXSA9IDIpLmlmIHsKCQkJCQkJCQkJLTEKCQkJCQkJCQl9IHsKCQkJCQkJCQkJMAoJCQkJCQkJCX0KCQkJCQkJCX0KCQkJCQkJfTsKCQkJCQkJeiA6PSB6ICsgaFtkICUgNiArIDFdOwoJCQkJCQlhLmFkZCEoeikKCQkJCQl9OwoJCQkJCWEucmVhbEltYWdpbmFyeQoJCQkJfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 3n)), _pi_1(_Fraction_2(-1n, 3n))],
            [_hyphenMinusGreaterThanSign_2("F", "F+F--F+F")],
            "F",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _h = [
            1n,
            _Complex_2(0.0, 1.0),
            _Complex_2(-1.0, 1.0),
            -1n,
            _Complex_2(0.0, -1.0),
            _Complex_2(1.0, -1.0),
          ];
          let _z = 0n;
          let _a = [_z];
          _toDo_3(
            0n,
            _hyphenMinus_2(_self, 1n),
            sl.annotateFunction(function (_n) {
              /* Statements */
              let _q = _integerDigits_2(_n, 4n);
              let _r = _size_1(_q);
              let _d = _sum_2(
                _to_2(1n, _r),
                sl.annotateFunction(function (_k) {
                  /* Statements */
                  return _if_3(
                    _equalsSign_2(_at_2(_q, _k), 1n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return 1n;
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _if_3(
                        _equalsSign_2(_at_2(_q, _k), 2n),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return -1n;
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return 0n;
                        }, []),
                      );
                    }, []),
                  );
                }, ["k"]),
              );
              _z = _plusSign_2(
                _z,
                _at_2(_h, _plusSign_2(_percentSign_2(_d, 6n), 1n)),
              );
              return _addInPlace_2(_a, _z);
            }, ["n"]),
          );
          return _realImaginary_1(_a);
        }, []),
      ),
    ]);
  }, ["self", "method"]),
], [
  ["levyCCurve"],
  ["self", "method"],
  "eyA6c2VsZiA6bWV0aG9kIHwKCQltZXRob2QuY2FzZU9mKAoJCQlbCgkJCQknQScgLT4gewoJCQkJCSdGJy5zaW1wbGVMaW5kZW5tYXllclN5c3RlbSgKCQkJCQkJWzEvNC5waSAtMS80LnBpXSwKCQkJCQkJWwoJCQkJCQkJJ0YnIC0+ICcrRi0tRisnCgkJCQkJCV0sCgkJCQkJCSdGJywKCQkJCQkJc2VsZgoJCQkJCSkKCQkJCX0sCgkJCQknQicgLT4gewoJCQkJCWxldCB6ID0gMDsKCQkJCQlsZXQgYSA9IFswXTsKCQkJCQkwLnRvRG8oc2VsZiAtIDEpIHsgOm4gfAoJCQkJCQl6IDo9IHogKyAoMEoxIF4gbi5oYW1taW5nV2VpZ2h0KTsKCQkJCQkJYS5hZGQhKHopCgkJCQkJfTsKCQkJCQlhLnJlYWxJbWFnaW5hcnkKCQkJCX0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 4n)), _pi_1(_Fraction_2(-1n, 4n))],
            [_hyphenMinusGreaterThanSign_2("F", "+F--F+")],
            "F",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _z = 0n;
          let _a = [0n];
          _toDo_3(
            0n,
            _hyphenMinus_2(_self, 1n),
            sl.annotateFunction(function (_n) {
              /* Statements */
              _z = _plusSign_2(
                _z,
                _circumflexAccent_2(_Complex_2(0.0, 1.0), _hammingWeight_1(_n)),
              );
              return _addInPlace_2(_a, _z);
            }, ["n"]),
          );
          return _realImaginary_1(_a);
        }, []),
      ),
    ]);
  }, ["self", "method"]),
], [
  ["mcWortersPentigree"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0YnLnNpbXBsZUxpbmRlbm1heWVyU3lzdGVtKAoJCQlbMS81LnBpIC0xLzUucGldLAoJCQlbCgkJCQknRicgLT4gJytGKytGLS0tLUYtLUYrK0YrK0YtJwoJCQldLAoJCQknRicsCgkJCXNlbGYKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 5n)), _pi_1(_Fraction_2(-1n, 5n))],
      [_hyphenMinusGreaterThanSign_2("F", "+F++F----F--F++F++F-")],
      "F",
      _self,
    );
  }, ["self"]),
], [
  ["minkowskiCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHogPSAwOwoJCWxldCBhID0gW3pdOwoJCWxldCBtID0gWzAgMSAwIC0xIC0xIDAgMSAwXTsKCQkwLnRvRG8oc2VsZiAtIDIpIHsgOm4gfAoJCQl6IDo9IHogKyAoMUkgXiBuLmludGVnZXJEaWdpdHMoOCkuc3VtIHsgOmQgfCBtW2QgKyAxXSB9KTsKCQkJYS5hZGQhKHopCgkJfTsKCQlhLnJlYWxJbWFnaW5hcnkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _z = 0n;
    let _a = [_z];
    let _m = [0n, 1n, 0n, -1n, -1n, 0n, 1n, 0n];
    _toDo_3(
      0n,
      _hyphenMinus_2(_self, 2n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        _z = _plusSign_2(
          _z,
          _circumflexAccent_2(
            _Complex_2(0.0, 1.0),
            _sum_2(
              _integerDigits_2(_n, 8n),
              sl.annotateFunction(function (_d) {
                /* Statements */
                return _at_2(_m, _plusSign_2(_d, 1n));
              }, ["d"]),
            ),
          ),
        );
        return _addInPlace_2(_a, _z);
      }, ["n"]),
    );
    return _realImaginary_1(_a);
  }, ["self"]),
], [
  ["mooreCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0YnLnNpbXBsZUxpbmRlbm1heWVyU3lzdGVtKAoJCQlbMS8yLnBpIC0xLzIucGldLAoJCQlbCgkJCQknTCcgLT4gJy1SRitMRkwrRlItJywKCQkJCSdSJyAtPiAnK0xGLVJGUi1GTCsnLAoJCQkJJ0YnIC0+ICdGJwoJCQldLAoJCQknTEZMK0YrTEZMJywKCQkJc2VsZgoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
      [
        _hyphenMinusGreaterThanSign_2("L", "-RF+LFL+FR-"),
        _hyphenMinusGreaterThanSign_2("R", "+LF-RFR-FL+"),
        _hyphenMinusGreaterThanSign_2("F", "F"),
      ],
      "LFL+F+LFL",
      _self,
    );
  }, ["self"]),
], [
  ["peanoCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0YnLnNpbXBsZUxpbmRlbm1heWVyU3lzdGVtKAoJCQlbMS8yLnBpIC0xLzIucGldLAoJCQlbCgkJCQknWCcgLT4gJ1hGWUZYK0YrWUZYRlktRi1YRllGWCcsCgkJCQknWScgLT4gJ1lGWEZZLUYtWEZZRlgrRitZRlhGWScsCgkJCQknRicgLT4gJ0YnCgkJCV0sCgkJCSdYJywKCQkJc2VsZgoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
      [
        _hyphenMinusGreaterThanSign_2("X", "XFYFX+F+YFXFY-F-XFYFX"),
        _hyphenMinusGreaterThanSign_2("Y", "YFXFY-F-XFYFX+F+YFXFY"),
        _hyphenMinusGreaterThanSign_2("F", "F"),
      ],
      "X",
      _self,
    );
  }, ["self"]),
], [
  ["pentadentriteCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0YnLnNpbXBsZUxpbmRlbm1heWVyU3lzdGVtKAoJCQlbMi81LnBpIC0yLzUucGldLAoJCQlbCgkJCQknRicgLT4gJ0YrRi1GLS1GK0YrRicKCQkJXSwKCQkJJ0YnLAoJCQlzZWxmCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(2n, 5n)), _pi_1(_Fraction_2(-2n, 5n))],
      [_hyphenMinusGreaterThanSign_2("F", "F+F-F--F+F+F")],
      "F",
      _self,
    );
  }, ["self"]),
], [
  ["sierpinskiArrowheadCurve"],
  ["self", "method"],
  "eyA6c2VsZiA6bWV0aG9kIHwKCQltZXRob2QuY2FzZU9mKAoJCQlbCgkJCQknQScgLT4gewoJCQkJCSdGJy5zaW1wbGVMaW5kZW5tYXllclN5c3RlbSgKCQkJCQkJWzEvMy5waSAtMS8zLnBpXSwKCQkJCQkJWwoJCQkJCQkJJ1gnIC0+ICdZRitYRitZJywKCQkJCQkJCSdZJyAtPiAnWEYtWUYtWCcsCgkJCQkJCQknRicgLT4gJ0YnCgkJCQkJCV0sCgkJCQkJCSdZRicsCgkJCQkJCXNlbGYKCQkJCQkpCgkJCQl9LAoJCQkJJ0InIC0+IHsKCQkJCQlsZXQgZHogPSBbMSAwSjEgLTFKMSAtMSAwSi0xIDFKLTFdOwoJCQkJCWxldCBrID0gZHouc2l6ZTsKCQkJCQlsZXQgeiA9IDA7CgkJCQkJbGV0IGQgPSAwOwoJCQkJCWxldCBuID0gLTE7CgkJCQkJbGV0IGEgPSBbXTsKCQkJCQlsZXQgbW92ZSA9IHsKCQkJCQkJeiA6PSB6ICsgZHpbMSArIChkICUgayldOwoJCQkJCQlhLmFkZCEoeikKCQkJCQl9OwoJCQkJCWxldCB4ID0geyA6ciB8CgkJCQkJCXIgOj0gciAtIDE7CgkJCQkJCShyID49IDApLmlmVHJ1ZSB7CgkJCQkJCQl5KHIpOwoJCQkJCQkJbW92ZSgpOwoJCQkJCQkJZCA6PSBkICsgMTsKCQkJCQkJCXgocik7CgkJCQkJCQltb3ZlKCk7CgkJCQkJCQlkIDo9IGQgKyAxOwoJCQkJCQkJeShyKQoJCQkJCQl9CgkJCQkJfTsKCQkJCQlsZXQgeSA9IHsgOnIgfAoJCQkJCQlyIDo9IHIgLSAxOwoJCQkJCQkociA+PSAwKS5pZlRydWUgewoJCQkJCQkJeChyKTsKCQkJCQkJCW1vdmUoKTsKCQkJCQkJCWQgOj0gZCAtIDE7CgkJCQkJCQl5KHIpOwoJCQkJCQkJbW92ZSgpOwoJCQkJCQkJZCA6PSBkIC0gMTsKCQkJCQkJCXgocikKCQkJCQkJfQoJCQkJCX07CgkJCQkJYS5hZGQhKHopOwoJCQkJCXgoc2VsZik7CgkJCQkJbW92ZSgpOwoJCQkJCWEucmVhbEltYWdpbmFyeQoJCQkJfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _simpleLindenmayerSystem_5(
            "F",
            [_pi_1(_Fraction_2(1n, 3n)), _pi_1(_Fraction_2(-1n, 3n))],
            [
              _hyphenMinusGreaterThanSign_2("X", "YF+XF+Y"),
              _hyphenMinusGreaterThanSign_2("Y", "XF-YF-X"),
              _hyphenMinusGreaterThanSign_2("F", "F"),
            ],
            "YF",
            _self,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _dz = [
            1n,
            _Complex_2(0.0, 1.0),
            _Complex_2(-1.0, 1.0),
            -1n,
            _Complex_2(0.0, -1.0),
            _Complex_2(1.0, -1.0),
          ];
          let _k = _size_1(_dz);
          let _z = 0n;
          let _d = 0n;
          let _n = -1n;
          let _a = [];
          let _move_0 = sl.annotateFunction(function () {
            /* Statements */
            _z = _plusSign_2(
              _z,
              _at_2(_dz, _plusSign_2(1n, _percentSign_2(_d, _k))),
            );
            return _addInPlace_2(_a, _z);
          }, []);
          sl.splArityCheck(_move_0, 0, "Initializer: _move_0");
          let _x_1 = sl.annotateFunction(function (_r) {
            /* Statements */
            _r = _hyphenMinus_2(_r, 1n);
            return _ifTrue_2(
              _greaterThanSignEqualsSign_2(_r, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _y_1(_r);
                _move_0();
                _d = _plusSign_2(_d, 1n);
                _x_1(_r);
                _move_0();
                _d = _plusSign_2(_d, 1n);
                return _y_1(_r);
              }, []),
            );
          }, ["r"]);
          sl.splArityCheck(_x_1, 1, "Initializer: _x_1");
          let _y_1 = sl.annotateFunction(function (_r) {
            /* Statements */
            _r = _hyphenMinus_2(_r, 1n);
            return _ifTrue_2(
              _greaterThanSignEqualsSign_2(_r, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _x_1(_r);
                _move_0();
                _d = _hyphenMinus_2(_d, 1n);
                _y_1(_r);
                _move_0();
                _d = _hyphenMinus_2(_d, 1n);
                return _x_1(_r);
              }, []),
            );
          }, ["r"]);
          sl.splArityCheck(_y_1, 1, "Initializer: _y_1");
          _addInPlace_2(_a, _z);
          _x_1(_self);
          _move_0();
          return _realImaginary_1(_a);
        }, []),
      ),
    ]);
  }, ["self", "method"]),
], [
  ["sierpinskiCarpet"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQkxIC0+IFsxIDEgMTsgMSAwIDE7IDEgMSAxXSwKCQkJMCAtPiBbMCAwIDA7IDAgMCAwOyAwIDAgMF0KCQldCgkJLnN1YnN0aXR1dGlvblN5c3RlbShbWzFdXSwgc2VsZikKCQkubGFzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(
      _substitutionSystem_3(
        [
          _hyphenMinusGreaterThanSign_2(1n, [[1n, 1n, 1n], [1n, 0n, 1n], [
            1n,
            1n,
            1n,
          ]]),
          _hyphenMinusGreaterThanSign_2(0n, [[0n, 0n, 0n], [0n, 0n, 0n], [
            0n,
            0n,
            0n,
          ]]),
        ],
        [[1n]],
        _self,
      ),
    );
  }, ["self"]),
], [
  ["sierpinskiCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0ZHJy5zaW1wbGVMaW5kZW5tYXllclN5c3RlbSgKCQkJWzEvNC5waSAtMS80LnBpXSwKCQkJWwoJCQkJJ1gnIC0+ICdYRitHK1hGLS1GLS1YRitHK1gnLAoJCQkJJ0YnIC0+ICdGJywKCQkJCSdHJyAtPiAnRycKCQkJXSwKCQkJJ0YtLVhGLS1GLS1YRicsCgkJCXNlbGYKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "FG",
      [_pi_1(_Fraction_2(1n, 4n)), _pi_1(_Fraction_2(-1n, 4n))],
      [
        _hyphenMinusGreaterThanSign_2("X", "XF+G+XF--F--XF+G+X"),
        _hyphenMinusGreaterThanSign_2("F", "F"),
        _hyphenMinusGreaterThanSign_2("G", "G"),
      ],
      "F--XF--F--XF",
      _self,
    );
  }, ["self"]),
], [
  ["sierpinskiSieve"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0YnLnNpbXBsZUxpbmRlbm1heWVyU3lzdGVtKAoJCQlbLTEvMy5waSAxLzMucGldLAoJCQlbCgkJCQknWCcgLT4gJy0tRlhGKytGWEYrK0ZYRi0tJywKCQkJCSdGJyAtPiAnRkYnCgkJCV0sCgkJCSdGWEYtLUZGLS1GRicsCgkJCXNlbGYKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(-1n, 3n)), _pi_1(_Fraction_2(1n, 3n))],
      [
        _hyphenMinusGreaterThanSign_2("X", "--FXF++FXF++FXF--"),
        _hyphenMinusGreaterThanSign_2("F", "FF"),
      ],
      "FXF--FF--FF",
      _self,
    );
  }, ["self"]),
], [
  ["vicsekCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0YnLnNpbXBsZUxpbmRlbm1heWVyU3lzdGVtKAoJCQlbMS8yLnBpIC0xLzIucGldLAoJCQlbCgkJCQknRicgLT4gJ0YtRitGK0YtRicKCQkJXSwKCQkJJ0YtRi1GLUYnLAoJCQlzZWxmCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simpleLindenmayerSystem_5(
      "F",
      [_pi_1(_Fraction_2(1n, 2n)), _pi_1(_Fraction_2(-1n, 2n))],
      [_hyphenMinusGreaterThanSign_2("F", "F-F+F+F-F")],
      "F-F-F-F",
      _self,
    );
  }, ["self"]),
], [
  ["wunderlichCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHMgPSBbMCAxIDIgMkoxIDFKMSAwSjEgMEoyIDFKMiAySjJdOwoJCWxldCB3ID0gcy5jb2xsZWN0IHsgOnogfAoJCQl6LmltYWdpbmFyeSArIHoucmVhbC5JCgkJfTsKCQlsZXQgciA9IFswIDEgMCAzIDIgMyAwIDEgMF07CgkJMS50b0NvbGxlY3Qoc2VsZikgeyA6biB8CgkJCWxldCBkID0gKG4gPiAxKS5pZiB7CgkJCQkobiAtIDEpLmludGVnZXJEaWdpdHMoOSkucmV2ZXJzZQoJCQl9IHsKCQkJCVswXQoJCQl9OwoJCQlsZXQgeiA9IHNbMSArIGRbMV1dOwoJCQkyLnRvRG8oZC5zaXplKSB7IDppIHwKCQkJCWxldCBjID0gKDMgXiAoaSAtIDEpIC0gMSkgLyAyICogMUoxOwoJCQkJeiA6PSAzIF4gKGkgLSAxKSAqIHdbMSArIGRbaV1dICsgYyArICgoeiAtIGMpICogKDBKMSBeIHJbMSArIGRbaV1dKSkKCQkJfTsKCQkJei5yZWFsSW1hZ2luYXJ5CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _s = [
      0n,
      1n,
      2n,
      _Complex_2(2.0, 1.0),
      _Complex_2(1.0, 1.0),
      _Complex_2(0.0, 1.0),
      _Complex_2(0.0, 2.0),
      _Complex_2(1.0, 2.0),
      _Complex_2(2.0, 2.0),
    ];
    let _w = _collect_2(
      _s,
      sl.annotateFunction(function (_z) {
        /* Statements */
        return _plusSign_2(_imaginary_1(_z), _I_1(_real_1(_z)));
      }, ["z"]),
    );
    let _r = [0n, 1n, 0n, 3n, 2n, 3n, 0n, 1n, 0n];
    return _toCollect_3(
      1n,
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _d = _if_3(
          _greaterThanSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _reverse_1(_integerDigits_2(_hyphenMinus_2(_n, 1n), 9n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [0n];
          }, []),
        );
        let _z = _at_2(_s, _plusSign_2(1n, _at_2(_d, 1n)));
        _toDo_3(
          2n,
          _size_1(_d),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _c = _asterisk_2(
              _solidus_2(
                _hyphenMinus_2(
                  _circumflexAccent_2(3n, _hyphenMinus_2(_i, 1n)),
                  1n,
                ),
                2n,
              ),
              _Complex_2(1.0, 1.0),
            );
            return _z = _plusSign_2(
              _plusSign_2(
                _asterisk_2(
                  _circumflexAccent_2(3n, _hyphenMinus_2(_i, 1n)),
                  _at_2(_w, _plusSign_2(1n, _at_2(_d, _i))),
                ),
                _c,
              ),
              _asterisk_2(
                _hyphenMinus_2(_z, _c),
                _circumflexAccent_2(
                  _Complex_2(0.0, 1.0),
                  _at_2(_r, _plusSign_2(1n, _at_2(_d, _i))),
                ),
              ),
            );
          }, ["i"]),
        );
        return _realImaginary_1(_z);
      }, ["n"]),
    );
  }, ["self"]),
], [
  ["zOrderCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJMC50b0NvbGxlY3Qoc2VsZiAtIDEpIHsgOm4gfAoJCQlsZXQgYiA9IG4uaW50ZWdlckRpZ2l0cygyKTsKCQkJbGV0IGsgPSBiLnNpemU7CgkJCWxldCBbeSwgeF0gPSBiLnBhZExlZnQoW2sgKyAoayAlIDIpXSwgMCkuZGVpbnRlcmxlYXZlKDIpOwoJCQlbeCwgeV0uY29sbGVjdCB7IDplYWNoIHwKCQkJCWVhY2guZnJvbURpZ2l0cygyKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _b = _integerDigits_2(_n, 2n);
        let _k = _size_1(_b);
        let __SplVar2 = _assertIsOfSize_2(
          _deinterleave_2(
            _padLeft_3(_b, [_plusSign_2(_k, _percentSign_2(_k, 2n))], 0n),
            2n,
          ),
          2n,
        );
        let _y = _at_2(__SplVar2, 1n);
        let _x = _at_2(__SplVar2, 2n);
        return _collect_2(
          [_x, _y],
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _fromDigits_2(_each, 2n);
          }, ["each"]),
        );
      }, ["n"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "FractalCurve", [[
  ["riemannFunction"],
  ["x", "a", "n"],
  "eyA6eCA6YSA6biB8CgkJMS4wLnRvKG4pLnN1bSB7IDppIHwKCQkJbGV0IGogPSBpIF4gYTsKCQkJc2luKGogKiB4KSAvIGoKCQl9Cgl9",
  sl.annotateFunction(function (_x, _a, _n) {
    /* Statements */
    return _sum_2(
      _to_2(1.0, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = _circumflexAccent_2(_i, _a);
        return _solidus_2(_sin_1(_asterisk_2(_j, _x)), _j);
      }, ["i"]),
    );
  }, ["x", "a", "n"]),
], [
  ["riemannFunction"],
  ["x"],
  "eyA6eCB8CgkJeC5yaWVtYW5uRnVuY3Rpb24oMi4wLCAxMDAuMCkKCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _riemannFunction_3(_x, 2.0, 100.0);
  }, ["x"]),
], [
  ["weierstrassFunction"],
  ["x", "a", "b", "n"],
  "eyA6eCA6YSA6YiA6biB8CgkJMC50b0NvbGxlY3QobikgeyA6aSB8CgkJCShhIF4gaSkgKiAoKGIgXiBpKSAqIHgucGkpLmNvcwoJCX0uc3VtCgl9",
  sl.annotateFunction(function (_x, _a, _b, _n) {
    /* Statements */
    return _sum_1(_toCollect_3(
      0n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _asterisk_2(
          _circumflexAccent_2(_a, _i),
          _cos_1(_asterisk_2(_circumflexAccent_2(_b, _i), _pi_1(_x))),
        );
      }, ["i"]),
    ));
  }, ["x", "a", "b", "n"]),
]]);
_declareMethodList_3(["Float", "Fraction"], "FractalCurve", [[
  ["takagiFunction"],
  ["x", "n"],
  "eyA6eCA6biB8CgkJbGV0IHMgPSB7IDp4IHwKCQkJbGV0IGQgPSB4IC0gZmxvb3IoeCk7CgkJCW1pbihkLCAxIC0gZCkKCQl9OwoJCTAudG8obiAtIDEpLnN1bSB7IDppIHwKCQkJcyh4ICogKDIgXiBpKSkgLyAoMiBeIGkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _s_1 = sl.annotateFunction(function (_x) {
      /* Statements */
      let _d = _hyphenMinus_2(_x, _floor_1(_x));
      return _min_2(_d, _hyphenMinus_2(1n, _d));
    }, ["x"]);
    sl.splArityCheck(_s_1, 1, "Initializer: _s_1");
    return _sum_2(
      _to_2(0n, _hyphenMinus_2(_n, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _solidus_2(
          _s_1(_asterisk_2(_x, _circumflexAccent_2(2n, _i))),
          _circumflexAccent_2(2n, _i),
        );
      }, ["i"]),
    );
  }, ["x", "n"]),
], [
  ["takagiFunction"],
  ["x"],
  "eyA6eCB8CgkJdGFrYWdpRnVuY3Rpb24oeCwgMTAwKQoJfQ==",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _takagiFunction_2(_x, 100n);
  }, ["x"]),
]]);
_declareMethodList_3(["Complex"], "FractalCurve", [[
  ["riemannFunction"],
  ["x", "a", "n"],
  "eyA6eCA6YSA6biB8CgkJMS50byhuKS5zdW0geyA6aSB8CgkJCSgwSjEucGkgKiAoaSBeIGEpICogeCkuZXhwIC8gKGkgXiBhKS5waQoJCX0KCX0=",
  sl.annotateFunction(function (_x, _a, _n) {
    /* Statements */
    return _sum_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _solidus_2(
          _exp_1(
            _asterisk_2(
              _asterisk_2(
                _pi_1(_Complex_2(0.0, 1.0)),
                _circumflexAccent_2(_i, _a),
              ),
              _x,
            ),
          ),
          _pi_1(_circumflexAccent_2(_i, _a)),
        );
      }, ["i"]),
    );
  }, ["x", "a", "n"]),
], [
  ["riemannFunction"],
  ["x"],
  "eyA6eCB8CgkJeC5yaWVtYW5uRnVuY3Rpb24oMiwgMTAwKQoJfQ==",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _riemannFunction_3(_x, 2n, 100n);
  }, ["x"]),
]]);
_declareMethodList_3(["List"], "FractalCurve", [[
  ["takagiFunction"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnRha2FnaUZ1bmN0aW9uKGspCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _takagiFunction_2(_each, _k);
      }, ["each"]),
    );
  }, ["self", "k"]),
], [
  ["takagiFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHRha2FnaUZ1bmN0aW9uLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _takagiFunction_1);
  }, ["self"]),
]]);
