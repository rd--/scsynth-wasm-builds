_declareMethodList_3(["@RandomNumberGenerator"], "StableDistribution", [[
  ["stableDistribution"],
  ["self", "alpha", "beta", "mu", "sigma"],
  "eyA6c2VsZiA6YWxwaGEgOmJldGEgOm11IDpzaWdtYSB8CgkJbGV0IHUgPSBzZWxmLm5leHRSYW5kb21GbG9hdCgtMC41LnBpLCAwLjUucGkpOwoJCWxldCB3ID0gc2VsZi5leHBvbmVudGlhbERpc3RyaWJ1dGlvbigxKTsKCQlsZXQgemV0YSA9IGJldGEubmVnYXRlICogKGFscGhhLnBpIC8gMikudGFuOwoJCWxldCB4aSA9IChhbHBoYSAhPSAxKS5pZiB7CgkJCSgxIC8gYWxwaGEpICogemV0YS5uZWdhdGUuYXJjVGFuCgkJfSB7CgkJCTEvMi5waQoJCX07CgkJbGV0IHggPSAoYWxwaGEgIT0gMSkuaWYgewoJCQkoKDEgKyB6ZXRhLnNxdWFyZSkgXiAoMSAvICgyICogYWxwaGEpKSkKCQkJKgoJCQkoc2luKGFscGhhICogKHUgKyB4aSkpIC8gKGNvcyh1KSBeICgxIC8gYWxwaGEpKSkKCQkJKgoJCQkoKGNvcyh1IC0gKGFscGhhICogKHUgKyB4aSkpKSAvIHcpIF4gKCgxIC0gYWxwaGEpIC8gYWxwaGEpKQoJCX0gewoJCQkoMSAvIHhpKQoJCQkqCgkJCSgKCQkJCSgoMS8yLnBpICsgKGJldGEgKiB1KSkgKiB0YW4odSkpCgkJCQktCgkJCQkoYmV0YSAqIGxvZygxLzIucGkgKiB3ICogY29zKHUpIC8gMS8yLnBpICsgKGJldGEgKiB1KSkpCgkJCSkKCQl9OwoJCWxldCB5ID0gKGFscGhhICE9IDEpLmlmIHsKCQkJKHNpZ21hICogeCkgKyBtdQoJCX0gewoJCQkoc2lnbWEgKiB4KSArICgoMiAvIDEucGkpICogYmV0YSAqIHNpZ21hICogbG9nKHNpZ21hKSkgKyBtdQoJCX07CgkJeQoJfQ==",
  sl.annotateFunction(function (_self, _alpha, _beta, _mu, _sigma) {
    /* Statements */
    let _u = _nextRandomFloat_3(_self, _pi_1(-0.5), _pi_1(0.5));
    let _w = _exponentialDistribution_2(_self, 1n);
    let _zeta = _asterisk_2(
      _negate_1(_beta),
      _tan_1(_solidus_2(_pi_1(_alpha), 2n)),
    );
    let _xi = _if_3(
      _exclamationMarkEqualsSign_2(_alpha, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_solidus_2(1n, _alpha), _arcTan_1(_negate_1(_zeta)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _pi_1(_Fraction_2(1n, 2n));
      }, []),
    );
    let _x = _if_3(
      _exclamationMarkEqualsSign_2(_alpha, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          _asterisk_2(
            _circumflexAccent_2(
              _plusSign_2(1n, _square_1(_zeta)),
              _solidus_2(1n, _asterisk_2(2n, _alpha)),
            ),
            _solidus_2(
              _sin_1(_asterisk_2(_alpha, _plusSign_2(_u, _xi))),
              _circumflexAccent_2(_cos_1(_u), _solidus_2(1n, _alpha)),
            ),
          ),
          _circumflexAccent_2(
            _solidus_2(
              _cos_1(
                _hyphenMinus_2(_u, _asterisk_2(_alpha, _plusSign_2(_u, _xi))),
              ),
              _w,
            ),
            _solidus_2(_hyphenMinus_2(1n, _alpha), _alpha),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          _solidus_2(1n, _xi),
          _hyphenMinus_2(
            _asterisk_2(
              _plusSign_2(_pi_1(_Fraction_2(1n, 2n)), _asterisk_2(_beta, _u)),
              _tan_1(_u),
            ),
            _asterisk_2(
              _beta,
              _log_1(
                _plusSign_2(
                  _solidus_2(
                    _asterisk_2(
                      _asterisk_2(_pi_1(_Fraction_2(1n, 2n)), _w),
                      _cos_1(_u),
                    ),
                    _pi_1(_Fraction_2(1n, 2n)),
                  ),
                  _asterisk_2(_beta, _u),
                ),
              ),
            ),
          ),
        );
      }, []),
    );
    let _y = _if_3(
      _exclamationMarkEqualsSign_2(_alpha, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_asterisk_2(_sigma, _x), _mu);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _plusSign_2(
            _asterisk_2(_sigma, _x),
            _asterisk_2(
              _asterisk_2(
                _asterisk_2(_solidus_2(2n, _pi_1(1n)), _beta),
                _sigma,
              ),
              _log_1(_sigma),
            ),
          ),
          _mu,
        );
      }, []),
    );
    return _y;
  }, ["self", "alpha", "beta", "mu", "sigma"]),
]]);
_declareType_6(
  "StableDistribution",
  false,
  "StableDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta", "mu", "sigma"],
  null,
);
_declareMethodList_3(["StableDistribution"], "StableDistribution", [[
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQlsZXQgbXUgPSBzZWxmLm11OwoJCWxldCBzaWdtYSA9IHNlbGYuc2lnbWE7CgkJewoJCQlybmcuc3RhYmxlRGlzdHJpYnV0aW9uKGFscGhhLCBiZXRhLCBtdSwgc2lnbWEpCgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _stableDistribution_5(_rng, _alpha, _beta, _mu, _sigma);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
]]);
_declareMethodList_3(["Float"], "StableDistribution", [[
  ["StableDistribution"],
  ["alpha", "beta", "mu", "sigma"],
  "eyA6YWxwaGEgOmJldGEgOm11IDpzaWdtYSB8CgkJbmV3U3RhYmxlRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKGFscGhhLCBiZXRhLCBtdSwgc2lnbWEpCgl9",
  sl.annotateFunction(function (_alpha, _beta, _mu, _sigma) {
    /* Statements */
    return _initializeSlots_5(
      _newStableDistribution_0(),
      _alpha,
      _beta,
      _mu,
      _sigma,
    );
  }, ["alpha", "beta", "mu", "sigma"]),
]]);
