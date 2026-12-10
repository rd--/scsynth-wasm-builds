_declareMethodList_3(["@RandomNumberGenerator"], "WeibullDistribution", [[
  ["weibullDistribution"],
  ["self", "alpha", "beta", "mu"],
  "eyA6c2VsZiA6YWxwaGEgOmJldGEgOm11IHwKCQlsZXQgciA9IDE7CgkJewoJCQlyID0gMQoJCX0ud2hpbGVUcnVlIHsKCQkJciA6PSBzZWxmLm5leHRSYW5kb21GbG9hdAoJCX07CgkJYmV0YSAqIChyLmxvZy5uZWdhdGUgXiAoMSAvIGFscGhhKSkgKyBtdQoJfQ==",
  sl.annotateFunction(function (_self, _alpha, _beta, _mu) {
    /* Statements */
    let _r = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_r, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _r = _nextRandomFloat_1(_self);
      }, []),
    );
    return _plusSign_2(
      _asterisk_2(
        _beta,
        _circumflexAccent_2(_negate_1(_log_1(_r)), _solidus_2(1n, _alpha)),
      ),
      _mu,
    );
  }, ["self", "alpha", "beta", "mu"]),
]]);
_declareType_6(
  "WeibullDistribution",
  false,
  "WeibullDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta", "mu"],
  null,
);
_declareMethodList_3(["WeibullDistribution"], "WeibullDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQlsZXQgbXUgPSBzZWxmLm11OwoJCXsgOnggfAoJCQkoeCA+PSAwLjApLmlmIHsKCQkJCTEuMCAtICgoKHggLSBtdSkgLyBiZXRhKSBeIGFscGhhKS5uZWdhdGUuZXhwCgkJCX0gewoJCQkJMC4wCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    let _mu = _mu_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(
            1.0,
            _exp_1(
              _negate_1(
                _circumflexAccent_2(
                  _solidus_2(_hyphenMinus_2(_x, _mu), _beta),
                  _alpha,
                ),
              ),
            ),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0.0;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["hazardFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQlsZXQgbXUgPSBzZWxmLm11OwoJCXsgOnggfAoJCQkoeCA+IG11KS5pZiB7CgkJCQkoYWxwaGEgKiAoKChtdS4tICsgeCkgLyBiZXRhKSBeICgtMS4wICsgYWxwaGEpKSkgLyBiZXRhCgkJCX0gewoJCQkJMC4wCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    let _mu = _mu_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_x, _mu),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            _asterisk_2(
              _alpha,
              _circumflexAccent_2(
                _solidus_2(_plusSign_2(_hyphenMinus_1(_mu), _x), _beta),
                _plusSign_2(-1.0, _alpha),
              ),
            ),
            _beta,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0.0;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["inverseCdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6cCB8CgkJCSgKCQkJCXAgPiAwLjAgJiB7CgkJCQkJcCA8IDEuMAoJCQkJfQoJCQkpLmlmIHsKCQkJCXNlbGYubXUgKyAoc2VsZi5iZXRhICogKCgxLjAgLSBwKS5sb2cuLSBeICgxLjAgLyBzZWxmLmFscGhhKSkpCgkJCX0gewoJCQkJKHAgPD0gMC4wKS5pZiB7CgkJCQkJc2VsZi5tdQoJCQkJfSB7CgkJCQkJSW5maW5pdHkKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_p) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _greaterThanSign_2(_p, 0.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_p, 1.0);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _mu_1(_self),
            _asterisk_2(
              _beta_1(_self),
              _circumflexAccent_2(
                _hyphenMinus_1(_log_1(_hyphenMinus_2(1.0, _p))),
                _solidus_2(1.0, _alpha_1(_self)),
              ),
            ),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSignEqualsSign_2(_p, 0.0),
            sl.annotateFunction(function () {
              /* Statements */
              return _mu_1(_self);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return Infinity;
            }, []),
          );
        }, []),
      );
    }, ["p"]);
  }, ["self"]),
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iZXRhICogKDEuMCArICgxLjAgLyBzZWxmLmFscGhhKSkuZ2FtbWEgKyBzZWxmLm11Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(
        _beta_1(_self),
        _gamma_1(_plusSign_2(1.0, _solidus_2(1.0, _alpha_1(_self)))),
      ),
      _mu_1(_self),
    );
  }, ["self"]),
], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iZXRhICogKDIuMC5sb2cgXiAoMS4wIC8gc2VsZi5hbHBoYSkpICsgc2VsZi5tdQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(
        _beta_1(_self),
        _circumflexAccent_2(_log_1(2.0), _solidus_2(1.0, _alpha_1(_self))),
      ),
      _mu_1(_self),
    );
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQlsZXQgbXUgPSBzZWxmLm11OwoJCXsgOnggfAoJCQkoeCA+PSBtdSkuaWYgewoJCQkJKGFscGhhIC8gYmV0YSkgKiAoKCh4IC0gbXUpIC8gYmV0YSkgXiAoYWxwaGEgLSAxKSkgKiAoKCh4IC0gbXUpIC8gYmV0YSkgXiBhbHBoYSkubmVnYXRlLmV4cAoJCQl9IHsKCQkJCTAuMAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    let _mu = _mu_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, _mu),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _asterisk_2(
              _solidus_2(_alpha, _beta),
              _circumflexAccent_2(
                _solidus_2(_hyphenMinus_2(_x, _mu), _beta),
                _hyphenMinus_2(_alpha, 1n),
              ),
            ),
            _exp_1(
              _negate_1(
                _circumflexAccent_2(
                  _solidus_2(_hyphenMinus_2(_x, _mu), _beta),
                  _alpha,
                ),
              ),
            ),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0.0;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQlsZXQgbXUgPSBzZWxmLm11OwoJCXsKCQkJcm5nLndlaWJ1bGxEaXN0cmlidXRpb24oYWxwaGEsIGJldGEsIG11KQoJCX0gISBzaGFwZQoJfQ==",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    let _mu = _mu_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _weibullDistribution_4(_rng, _alpha, _beta, _mu);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
]]);
_declareMethodList_3(["Float", "Symbol"], "WeibullDistribution", [[
  ["WeibullDistribution"],
  ["alpha", "beta", "mu"],
  "eyA6YWxwaGEgOmJldGEgOm11IHwKCQluZXdXZWlidWxsRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKGFscGhhLCBiZXRhLCBtdSkKCX0=",
  sl.annotateFunction(function (_alpha, _beta, _mu) {
    /* Statements */
    return _initializeSlots_4(_newWeibullDistribution_0(), _alpha, _beta, _mu);
  }, ["alpha", "beta", "mu"]),
]]);
