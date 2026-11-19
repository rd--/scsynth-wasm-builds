sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "WeibullDistribution",
  "weibullDistribution",
  ["self", "alpha", "beta", "mu"],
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
  "{ :self :alpha :beta :mu |\n\t\tlet r = 1;\n\t\t{\n\t\t\tr = 1\n\t\t}.whileTrue {\n\t\t\tr := self.nextRandomFloat\n\t\t};\n\t\tbeta * (r.log.negate ^ (1 / alpha)) + mu\n\t}",
);

sl.addType(
  false,
  "WeibullDistribution",
  "WeibullDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta", "mu"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "WeibullDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "WeibullDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "WeibullDistribution",
);

sl.addMethodToExistingType(
  "WeibullDistribution",
  "WeibullDistribution",
  "cdf",
  ["self"],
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
  "{ :self |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\tlet mu = self.mu;\n\t\t{ :x |\n\t\t\t(x >= 0.0).if {\n\t\t\t\t1.0 - (((x - mu) / beta) ^ alpha).negate.exp\n\t\t\t} {\n\t\t\t\t0.0\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "WeibullDistribution",
  "WeibullDistribution",
  "hazardFunction",
  ["self"],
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
  "{ :self |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\tlet mu = self.mu;\n\t\t{ :x |\n\t\t\t(x > mu).if {\n\t\t\t\t(alpha * (((mu.- + x) / beta) ^ (-1.0 + alpha))) / beta\n\t\t\t} {\n\t\t\t\t0.0\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "WeibullDistribution",
  "WeibullDistribution",
  "inverseCdf",
  ["self"],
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
  "{ :self |\n\t\t{ :p |\n\t\t\t(\n\t\t\t\tp > 0.0 & {\n\t\t\t\t\tp < 1.0\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\tself.mu + (self.beta * ((1.0 - p).log.- ^ (1.0 / self.alpha)))\n\t\t\t} {\n\t\t\t\t(p <= 0.0).if {\n\t\t\t\t\tself.mu\n\t\t\t\t} {\n\t\t\t\t\tInfinity\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "WeibullDistribution",
  "WeibullDistribution",
  "mean",
  ["self"],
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
  "{ :self |\n\t\tself.beta * (1.0 + (1.0 / self.alpha)).gamma + self.mu\n\t}",
);

sl.addMethodToExistingType(
  "WeibullDistribution",
  "WeibullDistribution",
  "median",
  ["self"],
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
  "{ :self |\n\t\tself.beta * (2.0.log ^ (1.0 / self.alpha)) + self.mu\n\t}",
);

sl.addMethodToExistingType(
  "WeibullDistribution",
  "WeibullDistribution",
  "pdf",
  ["self"],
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
  "{ :self |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\tlet mu = self.mu;\n\t\t{ :x |\n\t\t\t(x >= mu).if {\n\t\t\t\t(alpha / beta) * (((x - mu) / beta) ^ (alpha - 1)) * (((x - mu) / beta) ^ alpha).negate.exp\n\t\t\t} {\n\t\t\t\t0.0\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "WeibullDistribution",
  "WeibullDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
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
  "{ :self :rng :shape |\n\t\tlet alpha = self.alpha;\n\t\tlet beta = self.beta;\n\t\tlet mu = self.mu;\n\t\t{\n\t\t\trng.weibullDistribution(alpha, beta, mu)\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "WeibullDistribution",
  "WeibullDistribution",
  ["alpha", "beta", "mu"],
  sl.annotateFunction(function (_alpha, _beta, _mu) {
    /* Statements */
    return _initializeSlots_4(_newWeibullDistribution_0(), _alpha, _beta, _mu);
  }, ["alpha", "beta", "mu"]),
  "{ :alpha :beta :mu |\n\t\tnewWeibullDistribution().initializeSlots(alpha, beta, mu)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "WeibullDistribution",
  "WeibullDistribution",
  ["alpha", "beta", "mu"],
  sl.annotateFunction(function (_alpha, _beta, _mu) {
    /* Statements */
    return _initializeSlots_4(_newWeibullDistribution_0(), _alpha, _beta, _mu);
  }, ["alpha", "beta", "mu"]),
  "{ :alpha :beta :mu |\n\t\tnewWeibullDistribution().initializeSlots(alpha, beta, mu)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "WeibullDistribution",
  "WeibullDistribution",
  ["alpha", "beta", "mu"],
  sl.annotateFunction(function (_alpha, _beta, _mu) {
    /* Statements */
    return _initializeSlots_4(_newWeibullDistribution_0(), _alpha, _beta, _mu);
  }, ["alpha", "beta", "mu"]),
  "{ :alpha :beta :mu |\n\t\tnewWeibullDistribution().initializeSlots(alpha, beta, mu)\n\t}",
);
