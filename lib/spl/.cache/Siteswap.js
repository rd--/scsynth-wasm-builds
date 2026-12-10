_declareMethodList_3(["List"], "Siteswap", [[
  ["isSiteswap"],
  ["t"],
  "eyA6dCB8CgkJdC5hbGxTYXRpc2Z5KGlzTm9uTmVnYXRpdmVJbnRlZ2VyLzEpICYgewoJCQlsZXQgbiA9IHQuc2l6ZTsKCQkJMUwudG8obikuY29sbGVjdCB7IDppIHwKCQkJCShpICsgdFtpXSkgJSBuCgkJCX0uaXNEdXBsaWNhdGVGcmVlCgkJfQoJfQ==",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _ampersand_2(
      _allSatisfy_2(_t, _isNonNegativeInteger_1),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _size_1(_t);
        return _isDuplicateFree_1(
          _collect_2(
            _to_2(1n, _n),
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _percentSign_2(_plusSign_2(_i, _at_2(_t, _i)), _n);
            }, ["i"]),
          ),
        );
      }, []),
    );
  }, ["t"]),
], [
  ["siteswapState"],
  ["t"],
  "eyA6dCB8CgkJbGV0IG4gPSB0LnNpemU7CgkJMUwudG8odC5tYXgpLmNvbGxlY3QgeyA6aSB8CgkJCTFMLnRvKG4pLmFueVNhdGlzZnkgeyA6aiB8CgkJCQlsZXQgayA9IChqICsgdFtqXSAtIGkpOwoJCQkJKGsgPiAwTCkgJiB7CgkJCQkJay5kaXZpc2libGUobikKCQkJCX0KCQkJfS5ib29sZQoJCX0ud2l0aG91dFRyYWlsaW5nKGlzWmVyby8xKQoJfQ==",
  sl.annotateFunction(function (_t) {
    /* Statements */
    let _n = _size_1(_t);
    return _withoutTrailing_2(
      _collect_2(
        _to_2(1n, _max_1(_t)),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _boole_1(
            _anySatisfy_2(
              _to_2(1n, _n),
              sl.annotateFunction(function (_j) {
                /* Statements */
                let _k = _hyphenMinus_2(_plusSign_2(_j, _at_2(_t, _j)), _i);
                return _ampersand_2(
                  _greaterThanSign_2(_k, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _divisible_2(_k, _n);
                  }, []),
                );
              }, ["j"]),
            ),
          );
        }, ["i"]),
      ),
      _isZero_1,
    );
  }, ["t"]),
], [
  ["siteswapStateAllowedTransitions"],
  ["sigma"],
  "eyA6c2lnbWEgfAoJCWxldCBuID0gc2lnbWEuc2l6ZTsKCQkoc2lnbWFbMUxdID0gMEwpLmlmIHsKCQkJWzBMXQoJCX0gewoJCQkxTC50byhuKS5zZWxlY3QgeyA6aiB8CgkJCQkoaiA9IG4pIHwgewoJCQkJCXNpZ21hW2ogKyAxTF0gPSAwTAoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_sigma) {
    /* Statements */
    let _n = _size_1(_sigma);
    return _if_3(
      _equalsSign_2(_at_2(_sigma, 1n), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _select_2(
          _to_2(1n, _n),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _verticalLine_2(
              _equalsSign_2(_j, _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_at_2(_sigma, _plusSign_2(_j, 1n)), 0n);
              }, []),
            );
          }, ["j"]),
        );
      }, []),
    );
  }, ["sigma"]),
], [
  ["siteswapStateTransition"],
  ["sigma", "j"],
  "eyA6c2lnbWEgOmogfAoJCWxldCBuID0gc2lnbWEuc2l6ZTsKCQlsZXQgbSA9IG4ubWF4KGopOwoJCWxldCByID0gTGlzdChtLCAwTCk7CgkJKGogPSAwTCkuaWYgewoJCQkxTC50byhuIC0gMUwpLmNvbGxlY3QgeyA6ayB8CgkJCQlyW2tdIDo9IHNpZ21hW2sgKyAxTF0KCQkJfQoJCX0gewoJCQlyW2pdIDo9IDFMOwoJCQkxTC50byhuIC0gMUwpLmNvbGxlY3QgeyA6ayB8CgkJCQkoayAhPSBqKS5pZlRydWUgewoJCQkJCXJba10gOj0gc2lnbWFbayArIDFMXQoJCQkJfQoJCQl9CgkJfTsKCQlyCgl9",
  sl.annotateFunction(function (_sigma, _j) {
    /* Statements */
    let _n = _size_1(_sigma);
    let _m = _max_2(_n, _j);
    let _r = _List_2(_m, 0n);
    _if_3(
      _equalsSign_2(_j, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _to_2(1n, _hyphenMinus_2(_n, 1n)),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _putInPlace_3(_r, _k, _at_2(_sigma, _plusSign_2(_k, 1n)));
          }, ["k"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_r, _j, 1n);
        return _collect_2(
          _to_2(1n, _hyphenMinus_2(_n, 1n)),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_k, _j),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _r,
                  _k,
                  _at_2(_sigma, _plusSign_2(_k, 1n)),
                );
              }, []),
            );
          }, ["k"]),
        );
      }, []),
    );
    return _r;
  }, ["sigma", "j"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Siteswap", [[
  ["siteswapStateAllowedTransitions"],
  ["sigma", "h"],
  "eyA6c2lnbWEgOmggfAoJCXNpZ21hLmludGVnZXJEaWdpdHMoMkwsIGgpCgkJLnJldmVyc2UKCQkuc2l0ZXN3YXBTdGF0ZUFsbG93ZWRUcmFuc2l0aW9ucwoJfQ==",
  sl.annotateFunction(function (_sigma, _h) {
    /* Statements */
    return _siteswapStateAllowedTransitions_1(
      _reverse_1(_integerDigits_3(_sigma, 2n, _h)),
    );
  }, ["sigma", "h"]),
], [
  ["siteswapStateTransition"],
  ["sigma", "j"],
  "eyA6c2lnbWEgOmogfAoJCShqID0gMEwpLmlmIHsKCQkJc2lnbWEgPj4gMUwKCQl9IHsKCQkJc2lnbWEuYml0WG9yKDFMIDw8IGopIC0gMUwgLyAyTAoJCX0KCX0=",
  sl.annotateFunction(function (_sigma, _j) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_j, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSignGreaterThanSign_2(_sigma, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _hyphenMinus_2(
            _bitXor_2(_sigma, _lessThanSignLessThanSign_2(1n, _j)),
            1n,
          ),
          2n,
        );
      }, []),
    );
  }, ["sigma", "j"]),
]]);
