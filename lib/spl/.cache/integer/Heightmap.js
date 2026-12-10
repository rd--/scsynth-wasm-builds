/*  Requires: RandomNumberGenerator  */

_declareMethodList_3(["@RandomNumberGenerator"], "Heightmap", [[
  ["diamondSquareAlgorithm"],
  ["self", "k", "h", "c"],
  "eyA6c2VsZiA6ayA6aCA6YyB8CgkJbGV0IG4gPSAoMiBeIGspICsgMTsKCQlsZXQgZHMgPSAyIF4gKDAgLSBoKTsKCQlsZXQgYXZlcmFnZSA9IHsgOmQgOmkgOmogOnYgOm9mZnNldHMgfAoJCQlsZXQgbiA9IGQuc2hhcGVbMV07CgkJCWxldCByZXMgPSAwOwoJCQlsZXQgayA9IDA7CgkJCW9mZnNldHMuZG8geyA6ZWFjaCB8CgkJCQlsZXQgW3AsIHFdID0gZWFjaDsKCQkJCWxldCBwcCA9IGkgKyAocCAqIHYpOwoJCQkJbGV0IHFxID0gaiArIChxICogdik7CgkJCQkoCgkJCQkJcHAuaXNCZXR3ZWVuKDAsIG4gLSAxKSAmIHsKCQkJCQkJcXEuaXNCZXR3ZWVuKDAsIG4gLSAxKQoJCQkJCX0KCQkJCSkuaWZUcnVlIHsKCQkJCQlyZXMgOj0gcmVzICsgZFtwcCArIDFdW3FxICsgMV07CgkJCQkJayA6PSBrICsgMQoJCQkJfQoJCQl9OwoJCQlyZXMgLyBrCgkJfTsKCQlsZXQgc3RlcCA9IHsgOmQgOncgOnMgfAoJCQlsZXQgbiA9IGQuc2hhcGVbMV07CgkJCWxldCB2ID0gdyAvLyAyOwoJCQlsZXQgZGlhbW9uZCA9IFstMSAtMTsgLTEgMTsgMSAxOyAxIC0xXTsKCQkJbGV0IHNxdWFyZSA9IFstMSAwOyAwIC0xOyAxIDA7IDAgMV07CgkJCVJhbmdlKHYsIG4gLSAxLCB3KS5kbyB7IDppIHwKCQkJCVJhbmdlKHYsIG4gLSAxLCB3KS5kbyB7IDpqIHwKCQkJCQlkW2kgKyAxXVtqICsgMV0gOj0gYXZlcmFnZShkLCBpLCBqLCB2LCBkaWFtb25kKSArIHNlbGYubmV4dFJhbmRvbUZsb2F0KDAgLSBzLCBzKQoJCQkJfQoJCQl9OwoJCQlSYW5nZSh2LCBuIC0gMSwgdykuZG8geyA6aSB8CgkJCQlSYW5nZSgwLCBuIC0gMSwgdykuZG8geyA6aiB8CgkJCQkJZFtpICsgMV1baiArIDFdIDo9IGF2ZXJhZ2UoZCwgaSwgaiwgdiwgc3F1YXJlKSArIHNlbGYubmV4dFJhbmRvbUZsb2F0KDAgLSBzLCBzKQoJCQkJfQoJCQl9OwoJCQlSYW5nZSgwLCBuIC0gMSwgdykuZG8geyA6aSB8CgkJCQlSYW5nZSh2LCBuIC0gMSwgdykuZG8geyA6aiB8CgkJCQkJZFtpICsgMV1baiArIDFdIDo9IGF2ZXJhZ2UoZCwgaSwgaiwgdiwgc3F1YXJlKSArIHNlbGYubmV4dFJhbmRvbUZsb2F0KDAgLSBzLCBzKQoJCQkJfQoJCQl9CgkJfTsKCQlsZXQgZCA9IFtuIG5dLnplcm9NYXRyaXg7CgkJbGV0IHcgPSBuIC0gMTsKCQlsZXQgcyA9IDE7CgkJZFtuXVsxXSA6PSBjWzFdOwoJCWRbbl1bbl0gOj0gY1syXTsKCQlkWzFdW25dIDo9IGNbM107CgkJZFsxXVsxXSA6PSBjWzRdOwoJCXsgdyA+IDEgfS53aGlsZVRydWUgewoJCQlzdGVwKGQsIHcsIHMpOwoJCQl3IDo9IHcgLy8gMjsKCQkJcyA6PSBzICogZHMKCQl9OwoJCWQKCX0=",
  sl.annotateFunction(function (_self, _k, _h, _c) {
    /* Statements */
    let _n = _plusSign_2(_circumflexAccent_2(2n, _k), 1n);
    let _ds = _circumflexAccent_2(2n, _hyphenMinus_2(0n, _h));
    let _average_5 = sl.annotateFunction(function (_d, _i, _j, _v, _offsets) {
      /* Statements */
      let _n = _at_2(_shape_1(_d), 1n);
      let _res = 0n;
      let _k = 0n;
      _do_2(
        _offsets,
        sl.annotateFunction(function (_each) {
          /* Statements */
          let __SplVar1 = _assertIsOfSize_2(_each, 2n);
          let _p = _at_2(__SplVar1, 1n);
          let _q = _at_2(__SplVar1, 2n);
          let _pp = _plusSign_2(_i, _asterisk_2(_p, _v));
          let _qq = _plusSign_2(_j, _asterisk_2(_q, _v));
          return _ifTrue_2(
            _ampersand_2(
              _isBetween_3(_pp, 0n, _hyphenMinus_2(_n, 1n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _isBetween_3(_qq, 0n, _hyphenMinus_2(_n, 1n));
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              _res = _plusSign_2(
                _res,
                _at_2(_at_2(_d, _plusSign_2(_pp, 1n)), _plusSign_2(_qq, 1n)),
              );
              return _k = _plusSign_2(_k, 1n);
            }, []),
          );
        }, ["each"]),
      );
      return _solidus_2(_res, _k);
    }, ["d", "i", "j", "v", "offsets"]);
    sl.splArityCheck(_average_5, 5, "Initializer: _average_5");
    let _step_3 = sl.annotateFunction(function (_d, _w, _s) {
      /* Statements */
      let _n = _at_2(_shape_1(_d), 1n);
      let _v = _solidusSolidus_2(_w, 2n);
      let _diamond = [[-1n, -1n], [-1n, 1n], [1n, 1n], [1n, -1n]];
      let _square = [[-1n, 0n], [0n, -1n], [1n, 0n], [0n, 1n]];
      _do_2(
        _Range_3(_v, _hyphenMinus_2(_n, 1n), _w),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _do_2(
            _Range_3(_v, _hyphenMinus_2(_n, 1n), _w),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _putInPlace_3(
                _at_2(_d, _plusSign_2(_i, 1n)),
                _plusSign_2(_j, 1n),
                _plusSign_2(
                  _average_5(_d, _i, _j, _v, _diamond),
                  _nextRandomFloat_3(_self, _hyphenMinus_2(0n, _s), _s),
                ),
              );
            }, ["j"]),
          );
        }, ["i"]),
      );
      _do_2(
        _Range_3(_v, _hyphenMinus_2(_n, 1n), _w),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _do_2(
            _Range_3(0n, _hyphenMinus_2(_n, 1n), _w),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _putInPlace_3(
                _at_2(_d, _plusSign_2(_i, 1n)),
                _plusSign_2(_j, 1n),
                _plusSign_2(
                  _average_5(_d, _i, _j, _v, _square),
                  _nextRandomFloat_3(_self, _hyphenMinus_2(0n, _s), _s),
                ),
              );
            }, ["j"]),
          );
        }, ["i"]),
      );
      return _do_2(
        _Range_3(0n, _hyphenMinus_2(_n, 1n), _w),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _do_2(
            _Range_3(_v, _hyphenMinus_2(_n, 1n), _w),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _putInPlace_3(
                _at_2(_d, _plusSign_2(_i, 1n)),
                _plusSign_2(_j, 1n),
                _plusSign_2(
                  _average_5(_d, _i, _j, _v, _square),
                  _nextRandomFloat_3(_self, _hyphenMinus_2(0n, _s), _s),
                ),
              );
            }, ["j"]),
          );
        }, ["i"]),
      );
    }, ["d", "w", "s"]);
    sl.splArityCheck(_step_3, 3, "Initializer: _step_3");
    let _d = _zeroMatrix_1([_n, _n]);
    let _w = _hyphenMinus_2(_n, 1n);
    let _s = 1n;
    _putInPlace_3(_at_2(_d, _n), 1n, _at_2(_c, 1n));
    _putInPlace_3(_at_2(_d, _n), _n, _at_2(_c, 2n));
    _putInPlace_3(_at_2(_d, 1n), _n, _at_2(_c, 3n));
    _putInPlace_3(_at_2(_d, 1n), 1n, _at_2(_c, 4n));
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_w, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _step_3(_d, _w, _s);
        _w = _solidusSolidus_2(_w, 2n);
        return _s = _asterisk_2(_s, _ds);
      }, []),
    );
    return _d;
  }, ["self", "k", "h", "c"]),
], [
  ["diamondSquareAlgorithm"],
  ["self", "k", "h"],
  "eyA6c2VsZiA6ayA6aCB8CgkJc2VsZi5kaWFtb25kU3F1YXJlQWxnb3JpdGhtKGssIGgsIFswIDAgMCAwXSkKCX0=",
  sl.annotateFunction(function (_self, _k, _h) {
    /* Statements */
    return _diamondSquareAlgorithm_4(_self, _k, _h, [0n, 0n, 0n, 0n]);
  }, ["self", "k", "h"]),
]]);
