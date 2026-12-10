/*  Requires: Fraction Float  */

_declareMethodList_3(["Fraction", "Float"], "Real", [[
  ["minkowskiQuestionMarkInverse"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHkgPSAoeCAvIDEuMCkuZmxvb3JGbG9hdDsKCQlsZXQgYml0cyA9IHggJSAxLjA7CgkJbGV0IGxvID0gWzAuMCwgMS4wXTsKCQlsZXQgaGkgPSBbMS4wLCAxLjBdOwoJCWxldCBpdGVyYXRpb25Db3VudCA9IDBMOwoJCXsKCQkJaXRlcmF0aW9uQ291bnQgPCAxNTJMICYgewoJCQkJKHkgKyAobG9bMV0gLyBsb1syXSkpIDwgKHkgKyAoaGlbMV0gLyBoaVsyXSkpCgkJCX0KCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBiaXQgPSAoMi4wICogYml0cyAvIDEuMCkuZmxvb3JGbG9hdDsKCQkJYml0cyA6PSAyLjAgKiBiaXRzICUgMS4wOwoJCQkoYml0ID4gMC4wKS5pZiB7CgkJCQlsbyA6PSBsbyArIGhpCgkJCX0gewoJCQkJaGkgOj0gaGkgKyBsbwoJCQl9OwoJCQlpdGVyYXRpb25Db3VudCA6PSBpdGVyYXRpb25Db3VudCArIDFMCgkJfTsKCQl5ICsgKGxvWzFdIC8gbG9bMl0pCgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _y = _floorFloat_1(_solidus_2(_x, 1.0));
    let _bits = _percentSign_2(_x, 1.0);
    let _lo = [0.0, 1.0];
    let _hi = [1.0, 1.0];
    let _iterationCount = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_iterationCount, 152n),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(
              _plusSign_2(_y, _solidus_2(_at_2(_lo, 1n), _at_2(_lo, 2n))),
              _plusSign_2(_y, _solidus_2(_at_2(_hi, 1n), _at_2(_hi, 2n))),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _bit = _floorFloat_1(_solidus_2(_asterisk_2(2.0, _bits), 1.0));
        _bits = _percentSign_2(_asterisk_2(2.0, _bits), 1.0);
        _if_3(
          _greaterThanSign_2(_bit, 0.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _lo = _plusSign_2(_lo, _hi);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _hi = _plusSign_2(_hi, _lo);
          }, []),
        );
        return _iterationCount = _plusSign_2(_iterationCount, 1n);
      }, []),
    );
    return _plusSign_2(_y, _solidus_2(_at_2(_lo, 1n), _at_2(_lo, 2n)));
  }, ["x"]),
], [
  ["muLawDecode"],
  ["y"],
  "eyA6eSB8CgkJbGV0IG11ID0gMjU1LjA7CgkJbGV0IGEgPSAoKDEuMCArIG11KSBeIHkuYWJzKSAtIDEuMDsKCQl5LnNpZ24gKiAoYSAvIG11KQoJfQ==",
  sl.annotateFunction(function (_y) {
    /* Statements */
    let _mu = 255.0;
    let _a = _hyphenMinus_2(
      _circumflexAccent_2(_plusSign_2(1.0, _mu), _abs_1(_y)),
      1.0,
    );
    return _asterisk_2(_sign_1(_y), _solidus_2(_a, _mu));
  }, ["y"]),
], [
  ["muLawEncode"],
  ["x"],
  "eyA6eCB8CgkJbGV0IG11ID0gMjU1LjA7CgkJbGV0IGEgPSAoMS4wICsgKG11ICogeC5hYnMpKS5sb2c7CgkJeC5zaWduICogKGEgLyAoMS4wICsgbXUpLmxvZykKCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _mu = 255.0;
    let _a = _log_1(_plusSign_2(1.0, _asterisk_2(_mu, _abs_1(_x))));
    return _asterisk_2(
      _sign_1(_x),
      _solidus_2(_a, _log_1(_plusSign_2(1.0, _mu))),
    );
  }, ["x"]),
]]);
_declareMethodList_3(["Float", "Fraction", "Integer"], "Real", [[
  ["numberExpand"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJbGV0IGkgPSBzZWxmLmFicy50cnVuY2F0ZTsKCQlsZXQgZiA9IHNlbGYuYWJzLmZyYWN0aW9uYWxQYXJ0OwoJCWxldCBkID0gaS5pbnRlZ2VyRGlnaXRzKGJhc2UpOwoJCWxldCBrID0gZC5zaXplOwoJCWxldCBtID0gay50b0J5KDFMLCAtMUwpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWJhc2UgXiAoZWFjaCAtIDFMKQoJCX07CgkJbGV0IGwgPSAoZCAqIG0pOwoJCShmID0gMEwpLmlmRmFsc2UgewoJCQlsW2tdIDo9IGxba10gKyBmCgkJfTsKCQlsICogc2VsZi5zaWduCgl9",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let _i = _truncate_1(_abs_1(_self));
    let _f = _fractionalPart_1(_abs_1(_self));
    let _d = _integerDigits_2(_i, _base);
    let _k = _size_1(_d);
    let _m = _collect_2(
      _toBy_3(_k, 1n, -1n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _circumflexAccent_2(_base, _hyphenMinus_2(_each, 1n));
      }, ["each"]),
    );
    let _l = _asterisk_2(_d, _m);
    _ifFalse_2(
      _equalsSign_2(_f, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_l, _k, _plusSign_2(_at_2(_l, _k), _f));
      }, []),
    );
    return _asterisk_2(_l, _sign_1(_self));
  }, ["self", "base"]),
]]);
