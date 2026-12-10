_declareMethodList_3(["Integer", "@SmallInteger"], "Meter", [[
  ["barlowBasicIndispensability"],
  ["p", "n"],
  "eyA6cCA6biB8CgkJcC5pc1ByaW1lLmlmIHsKCQkJKHAgPSAyTCkuaWYgewoJCQkJcCAtIG4KCQkJfSB7CgkJCQkocCAtIDFMID0gbikuaWYgewoJCQkJCShwIC8gNEwpLmludGVnZXJQYXJ0CgkJCQl9IHsKCQkJCQlsZXQgcyA9IChwIC0gMUwpLnByaW1lRmFjdG9ycy5zb3J0IShpc0dyZWF0ZXIvMik7CgkJCQkJbGV0IG0gPSBuIC0gKG4gLyBwKS5pbnRlZ2VyUGFydDsKCQkJCQlsZXQgcSA9IGJhcmxvd0luZGlzcGVuc2FiaWxpdHkocywgbSk7CgkJCQkJKHEgKyAoMkwgKiAoKHEgKyAxTCkgLyBwKS5zcXJ0KSkuaW50ZWdlclBhcnQKCQkJCX0KCQkJfQoJCX0gewoJCQlwLmVycm9yKCdiYXJsb3dCYXNpY0luZGlzcGVuc2FiaWxpdHknKQoJCX0KCX0=",
  sl.annotateFunction(function (_p, _n) {
    /* Statements */
    return _if_3(
      _isPrime_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_p, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(_p, _n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_hyphenMinus_2(_p, 1n), _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _integerPart_1(_solidus_2(_p, 4n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _s = _sortInPlace_2(
                  _primeFactors_1(_hyphenMinus_2(_p, 1n)),
                  _isGreater_2,
                );
                let _m = _hyphenMinus_2(_n, _integerPart_1(_solidus_2(_n, _p)));
                let _q = _barlowIndispensability_2(_s, _m);
                return _integerPart_1(
                  _plusSign_2(
                    _q,
                    _asterisk_2(
                      2n,
                      _sqrt_1(_solidus_2(_plusSign_2(_q, 1n), _p)),
                    ),
                  ),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_p, "barlowBasicIndispensability");
      }, []),
    );
  }, ["p", "n"]),
]]);
_declareMethodList_3(["List"], "Meter", [[
  ["barlowIndispensabilities"],
  ["p"],
  "eyA6cCB8CgkJMS50b0NvbGxlY3QocC5wcm9kdWN0KSB7IDplYWNoIHwKCQkJcC5iYXJsb3dJbmRpc3BlbnNhYmlsaXR5KGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _toCollect_3(
      1n,
      _product_1(_p),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _barlowIndispensability_2(_p, _each);
      }, ["each"]),
    );
  }, ["p"]),
], [
  ["barlowIndispensability"],
  ["p", "n"],
  "eyA6cCA6biB8CgkJcC5hbGxTYXRpc2Z5KGlzUHJpbWUvMSkuaWYgewoJCQlsZXQgeiA9IHAuc2l6ZTsKCQkJbGV0IG0gPSBwLnByb2R1Y3Q7CgkJCWxldCB1ID0gKG4gLSAyKSAlIG07CgkJCWxldCBpeCA9IHsgOmsgfAoJCQkJKChrID0gMCkgfHwgKGsgPSAoeiArIDEpKSkuaWYgewoJCQkJCTEKCQkJCX0gewoJCQkJCXBba10KCQkJCX0KCQkJfTsKCQkJMC50b0NvbGxlY3QoeiAtIDEpIHsgOnIgfAoJCQkJbGV0IG0yID0gMC50b0NvbGxlY3QocikgeyA6ayB8CgkJCQkJaXgoeiArIDEgLSBrKQoJCQkJfS5wcm9kdWN0OwoJCQkJbGV0IGEgPSBpeCh6IC0gcik7CgkJCQlsZXQgYiA9IDEgKyAodSAvIG0yKS5pbnRlZ2VyUGFydDsKCQkJCWxldCBjID0gMSArIChiICUgYSk7CgkJCQlsZXQgZCA9IGJhcmxvd0Jhc2ljSW5kaXNwZW5zYWJpbGl0eShhLCBjKTsKCQkJCWxldCBlID0gMC50b0NvbGxlY3QoeiAtIHIgLSAxLCBpeC8xKS5wcm9kdWN0OwoJCQkJZSAqIGQKCQkJfS5zdW0KCQl9IHsKCQkJcC5lcnJvcignTGlzdD4+YmFybG93SW5kaXNwZW5zYWJpbGl0eScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_p, _n) {
    /* Statements */
    return _if_3(
      _allSatisfy_2(_p, _isPrime_1),
      sl.annotateFunction(function () {
        /* Statements */
        let _z = _size_1(_p);
        let _m = _product_1(_p);
        let _u = _percentSign_2(_hyphenMinus_2(_n, 2n), _m);
        let _ix_1 = sl.annotateFunction(function (_k) {
          /* Statements */
          return _if_3(
            _verticalLineVerticalLine_2(
              _equalsSign_2(_k, 0n),
              _equalsSign_2(_k, _plusSign_2(_z, 1n)),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _at_2(_p, _k);
            }, []),
          );
        }, ["k"]);
        sl.splArityCheck(_ix_1, 1, "Initializer: _ix_1");
        return _sum_1(
          _toCollect_3(
            0n,
            _hyphenMinus_2(_z, 1n),
            sl.annotateFunction(function (_r) {
              /* Statements */
              let _m2 = _product_1(
                _toCollect_3(
                  0n,
                  _r,
                  sl.annotateFunction(function (_k) {
                    /* Statements */
                    return _ix_1(_hyphenMinus_2(_plusSign_2(_z, 1n), _k));
                  }, ["k"]),
                ),
              );
              let _a = _ix_1(_hyphenMinus_2(_z, _r));
              let _b = _plusSign_2(1n, _integerPart_1(_solidus_2(_u, _m2)));
              let _c = _plusSign_2(1n, _percentSign_2(_b, _a));
              let _d = _barlowBasicIndispensability_2(_a, _c);
              let _e = _product_1(
                _toCollect_3(
                  0n,
                  _hyphenMinus_2(_hyphenMinus_2(_z, _r), 1n),
                  _ix_1,
                ),
              );
              return _asterisk_2(_e, _d);
            }, ["r"]),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_p, "List>>barlowIndispensability");
      }, []),
    );
  }, ["p", "n"]),
]]);
