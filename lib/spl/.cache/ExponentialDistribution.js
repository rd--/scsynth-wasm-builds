sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "ExponentialDistribution",
  "exponentialDistribution",
  ["self", "lambda"],
  sl.annotateFunction(function (_self, _lambda) {
    /* Statements */
    let _u = _nextRandomFloat_1(_self);
    return _solidus_2(_log_1(_hyphenMinus_2(1n, _u)), _hyphenMinus_1(_lambda));
  }, ["self", "lambda"]),
  "{ :self :lambda |\n\t\tlet u = self.nextRandomFloat;\n\t\t(1 - u).log / lambda.-\n\t}",
);

sl.addType(
  false,
  "ExponentialDistribution",
  "ExponentialDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["lambda"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "ExponentialDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "ExponentialDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "ExponentialDistribution",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "beta",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1n, _lambda_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1 / self.lambda\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "cdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lambda = _lambda_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(
            1n,
            _exp_1(_asterisk_2(_asterisk_2(-1n, _x), _lambda)),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet lambda = self.lambda;\n\t\t{ :x |\n\t\t\t(x >= 0).if {\n\t\t\t\t1 - (-1 * x * lambda).exp\n\t\t\t} {\n\t\t\t\t0\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "hazardFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lambda = _lambda_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _lambda;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet lambda = self.lambda;\n\t\t{ :x |\n\t\t\t(x >= 0).if {\n\t\t\t\tlambda\n\t\t\t} {\n\t\t\t\t0\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "inverseCdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lambda = _lambda_1(_self);
    return sl.annotateFunction(function (_p) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _lessThanSign_2(_p, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(_p, 0n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            _asterisk_2(-1n, _log_1(_hyphenMinus_2(1n, _p))),
            _lambda,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return Infinity;
        }, []),
      );
    }, ["p"]);
  }, ["self"]),
  "{ :self |\n\t\tlet lambda = self.lambda;\n\t\t{ :p |\n\t\t\t(p < 1 & { p >= 0 }).if {\n\t\t\t\t-1 * (1 - p).log / lambda\n\t\t\t} {\n\t\t\t\tInfinity\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "inverseSurvivalFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lambda = _lambda_1(_self);
    return sl.annotateFunction(function (_p) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _lessThanSignEqualsSign_2(_p, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(_p, 0n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(-1n, _solidus_2(_log_1(_p), _lambda));
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSignEqualsSign_2(_p, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return Infinity;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          );
        }, []),
      );
    }, ["p"]);
  }, ["self"]),
  "{ :self |\n\t\tlet lambda = self.lambda;\n\t\t{ :p |\n\t\t\t(p <= 1 & { p >= 0 }).if {\n\t\t\t\t-1 * (p.log / lambda)\n\t\t\t} {\n\t\t\t\t(p <= 0).if {\n\t\t\t\t\tInfinity\n\t\t\t\t} {\n\t\t\t\t\t0\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "kurtosis",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 9n;
  }, ["unused"]),
  "{ :unused |\n\t\t9\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "mean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _beta_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.beta\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "median",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_log_1(2n), _lambda_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t2.log / self.lambda\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _lambda = _lambda_1(_self);
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _exp_1(_asterisk_2(_asterisk_2(-1n, _x), _lambda)),
            _lambda,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\t{ :x |\n\t\t\tlet lambda = self.lambda;\n\t\t\t(x >= 0).if {\n\t\t\t\t(-1 * x * lambda).exp * lambda\n\t\t\t} {\n\t\t\t\t0\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "quantileFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_q) {
      /* Statements */
      return _negate_1(
        _solidus_2(_log_1(_hyphenMinus_2(1n, _q)), _lambda_1(_self)),
      );
    }, ["q"]);
  }, ["self"]),
  "{ :self |\n\t\t{ :q |\n\t\t\t((1 - q).log / self.lambda).negate\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _lambda = _lambda_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exponentialDistribution_2(_rng, _lambda);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet lambda = self.lambda;\n\t\t{\n\t\t\trng.exponentialDistribution(lambda)\n\t\t} ! shape\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "skewness",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
  "{ :unused |\n\t\t2\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "standardDeviation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _beta_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.beta\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "survivalFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lambda = _lambda_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _exp_1(_asterisk_2(_asterisk_2(-1n, _x), _lambda));
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet lambda = self.lambda;\n\t\t{ :x |\n\t\t\t(x >= 0).if {\n\t\t\t\t(-1 * x * lambda).exp\n\t\t\t} {\n\t\t\t\t1\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ExponentialDistribution",
  "ExponentialDistribution",
  "variance",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1n, _square_1(_lambda_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\t1 / self.lambda.square\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ExponentialDistribution",
  "ExponentialDistribution",
  ["lambda"],
  sl.annotateFunction(function (_lambda) {
    /* Statements */
    return _initializeSlots_2(_newExponentialDistribution_0(), _lambda);
  }, ["lambda"]),
  "{ :lambda |\n\t\tnewExponentialDistribution().initializeSlots(lambda)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "ExponentialDistribution",
  "ExponentialDistribution",
  ["lambda"],
  sl.annotateFunction(function (_lambda) {
    /* Statements */
    return _initializeSlots_2(_newExponentialDistribution_0(), _lambda);
  }, ["lambda"]),
  "{ :lambda |\n\t\tnewExponentialDistribution().initializeSlots(lambda)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "ExponentialDistribution",
  "ExponentialDistribution",
  ["lambda"],
  sl.annotateFunction(function (_lambda) {
    /* Statements */
    return _initializeSlots_2(_newExponentialDistribution_0(), _lambda);
  }, ["lambda"]),
  "{ :lambda |\n\t\tnewExponentialDistribution().initializeSlots(lambda)\n\t}",
);
