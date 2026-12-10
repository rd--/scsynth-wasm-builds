_declareMethodList_3(["@RandomNumberGenerator"], "GammaDistribution", [[
  ["chiSquareistribution"],
  ["self", "nu"],
  "eyA6c2VsZiA6bnUgfAoJCXNlbGYuZ2FtbWFEaXN0cmlidXRpb24obnUgLyAyLjAsIDIuMCkKCX0=",
  sl.annotateFunction(function (_self, _nu) {
    /* Statements */
    return _gammaDistribution_3(_self, _solidus_2(_nu, 2.0), 2.0);
  }, ["self", "nu"]),
], [
  ["gammaDistribution"],
  ["self", "alpha", "beta"],
  "eyA6c2VsZiA6YWxwaGEgOmJldGEgfAoJCWxldCBhID0gbmlsOwoJCWxldCBhRml4ID0gbmlsOwoJCShhbHBoYSA8IDEuMCkuaWYgewoJCQlhIDo9IGFscGhhICsgMS4wOwoJCQlhRml4IDo9IHNlbGYubmV4dFJhbmRvbUZsb2F0IF4gKDEuMCAvIGFscGhhKQoJCX0gewoJCQlhIDo9IGFscGhhOwoJCQlhRml4IDo9IDEuMAoJCX07CgkJbGV0IGQgPSBhIC0gKDEuMCAvIDMuMCk7CgkJbGV0IGMgPSAxLjAgLyAoOS4wICogZCkuc3FydDsKCQlsZXQgdSA9IG5pbDsKCQlsZXQgdiA9IG5pbDsKCQlsZXQgeCA9IG5pbDsKCQl7CgkJCXsKCQkJCXggOj0gc2VsZi5ub3JtYWxEaXN0cmlidXRpb24oMC4wLCAxLjApOwoJCQkJdiA6PSAxLjAgKyAoYyAqIHgpCgkJCX0uZG9XaGlsZVRydWUgewoJCQkJdiA8PSAwLjAKCQkJfTsKCQkJdiA6PSB2ICogdiAqIHY7CgkJCXggOj0geCAqIHg7CgkJCXUgOj0gc2VsZi5uZXh0UmFuZG9tRmxvYXQKCQl9LmRvV2hpbGVUcnVlIHsKCQkJdSA+PSAoMS4wIC0gKDAuMDMzMSAqIHggKiB4KSkgfCB7CgkJCQl1LmxvZyA+PSAoKDAuNSAqIHgpICsgKGQgKiAoMS4wIC0gdiArIHYubG9nKSkpCgkJCX0KCQl9OwoJCWFGaXggKiBkICogdiAqIGJldGEKCX0=",
  sl.annotateFunction(function (_self, _alpha, _beta) {
    /* Statements */
    let _a = null;
    let _aFix = null;
    _if_3(
      _lessThanSign_2(_alpha, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        _a = _plusSign_2(_alpha, 1.0);
        return _aFix = _circumflexAccent_2(
          _nextRandomFloat_1(_self),
          _solidus_2(1.0, _alpha),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _a = _alpha;
        return _aFix = 1.0;
      }, []),
    );
    let _d = _hyphenMinus_2(_a, _solidus_2(1.0, 3.0));
    let _c = _solidus_2(1.0, _sqrt_1(_asterisk_2(9.0, _d)));
    let _u = null;
    let _v = null;
    let _x = null;
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _doWhileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            _x = _normalDistribution_3(_self, 0.0, 1.0);
            return _v = _plusSign_2(1.0, _asterisk_2(_c, _x));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_v, 0.0);
          }, []),
        );
        _v = _asterisk_2(_asterisk_2(_v, _v), _v);
        _x = _asterisk_2(_x, _x);
        return _u = _nextRandomFloat_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _greaterThanSignEqualsSign_2(
            _u,
            _hyphenMinus_2(1.0, _asterisk_2(_asterisk_2(0.0331, _x), _x)),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _log_1(_u),
              _plusSign_2(
                _asterisk_2(0.5, _x),
                _asterisk_2(
                  _d,
                  _plusSign_2(_hyphenMinus_2(1.0, _v), _log_1(_v)),
                ),
              ),
            );
          }, []),
        );
      }, []),
    );
    return _asterisk_2(_asterisk_2(_asterisk_2(_aFix, _d), _v), _beta);
  }, ["self", "alpha", "beta"]),
]]);
_declareType_6(
  "GammaDistribution",
  false,
  "GammaDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta"],
  null,
);
_declareMethodList_3(["GammaDistribution"], "GammaDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDp4IHwKCQkJKHggLyBiZXRhKS5sb3dlckluY29tcGxldGVHYW1tYShhbHBoYSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _lowerIncompleteGamma_2(_solidus_2(_x, _beta), _alpha);
    }, ["x"]);
  }, ["self"]),
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbHBoYSAqIHNlbGYuYmV0YQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_alpha_1(_self), _beta_1(_self));
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6eCB8CgkJCWxldCBhbHBoYSA9IHNlbGYuYWxwaGE7CgkJCWxldCBiZXRhID0gc2VsZi5iZXRhOwoJCQkoKHggLyBiZXRhKS4tLmV4cCAqICh4IF4gKGFscGhhIC0gMSkpICogKGJldGEgXiBhbHBoYS4tKSkgLyBhbHBoYS5nYW1tYQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      return _solidus_2(
        _asterisk_2(
          _asterisk_2(
            _exp_1(_hyphenMinus_1(_solidus_2(_x, _beta))),
            _circumflexAccent_2(_x, _hyphenMinus_2(_alpha, 1n)),
          ),
          _circumflexAccent_2(_beta, _hyphenMinus_1(_alpha)),
        ),
        _gamma_1(_alpha),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7CgkJCXJuZy5nYW1tYURpc3RyaWJ1dGlvbihhbHBoYSwgYmV0YSkKCQl9ICEgc2hhcGUKCX0=",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _gammaDistribution_3(_rng, _alpha, _beta);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
], [
  ["survivalFunction"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJKHggLyBzZWxmLmJldGEpLnVwcGVySW5jb21wbGV0ZUdhbW1hKHNlbGYuYWxwaGEpCgl9",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    return _upperIncompleteGamma_2(
      _solidus_2(_x, _beta_1(_self)),
      _alpha_1(_self),
    );
  }, ["self", "x"]),
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbHBoYSAqIHNlbGYuYmV0YS5zcXVhcmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_alpha_1(_self), _square_1(_beta_1(_self)));
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Symbol"], "GammaDistribution", [[
  ["ChiSquareDistribution"],
  ["nu"],
  "eyA6bnUgfAoJCW5ld0dhbW1hRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKG51IC8gMiwgMikKCX0=",
  sl.annotateFunction(function (_nu) {
    /* Statements */
    return _initializeSlots_3(
      _newGammaDistribution_0(),
      _solidus_2(_nu, 2n),
      2n,
    );
  }, ["nu"]),
], [
  ["GammaDistribution"],
  ["alpha", "beta"],
  "eyA6YWxwaGEgOmJldGEgfAoJCW5ld0dhbW1hRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKGFscGhhLCBiZXRhKQoJfQ==",
  sl.annotateFunction(function (_alpha, _beta) {
    /* Statements */
    return _initializeSlots_3(_newGammaDistribution_0(), _alpha, _beta);
  }, ["alpha", "beta"]),
]]);
