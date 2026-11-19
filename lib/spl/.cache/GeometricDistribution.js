sl.addType(
  false,
  "GeometricDistribution",
  "GeometricDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["p"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "GeometricDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "GeometricDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "GeometricDistribution",
);

sl.addMethodToExistingType(
  "GeometricDistribution",
  "GeometricDistribution",
  "cdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(
            1n,
            _circumflexAccent_2(
              _hyphenMinus_2(1n, _p),
              _plusSign_2(1n, _floor_1(_x)),
            ),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.p;\n\t\t{ :x |\n\t\t\t(x >= 0).if {\n\t\t\t\t1 - ((1 - p) ^ (1 + x.floor))\n\t\t\t} {\n\t\t\t\t0\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "GeometricDistribution",
  "GeometricDistribution",
  "mean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    return _plusSign_2(-1n, _solidus_2(1n, _p));
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.p;\n\t\t-1 + (1 / p)\n\t}",
);

sl.addMethodToExistingType(
  "GeometricDistribution",
  "GeometricDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _p = _p_1(_self);
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _circumflexAccent_2(_hyphenMinus_2(1n, _p), _x),
            _p,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\t{ :x |\n\t\t\tlet p = self.p;\n\t\t\t(x >= 0).if {\n\t\t\t\t((1 - p) ^ x) * p\n\t\t\t} {\n\t\t\t\t0\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "GeometricDistribution",
  "GeometricDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _p = _p_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _i = 0n;
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(
              _nextRandomFloat_3(_rng, 0n, 1n),
              _p,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _i = _plusSign_2(_i, 1n);
          }, []),
        );
        return _i;
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet p = self.p;\n\t\t{\n\t\t\tlet i = 0;\n\t\t\t{\n\t\t\t\trng.nextRandomFloat(0, 1) <= p\n\t\t\t}.whileFalse {\n\t\t\t\ti := i + 1\n\t\t\t};\n\t\t\ti\n\t\t} ! shape\n\t}",
);

sl.addMethodToExistingType(
  "GeometricDistribution",
  "GeometricDistribution",
  "skewness",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    return _solidus_2(_hyphenMinus_2(2n, _p), _sqrt_1(_hyphenMinus_2(1n, _p)));
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.p;\n\t\t(2 - p) / (1 - p).sqrt\n\t}",
);

sl.addMethodToExistingType(
  "GeometricDistribution",
  "GeometricDistribution",
  "variance",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    return _solidus_2(_hyphenMinus_2(1n, _p), _square_1(_p));
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.p;\n\t\t(1 - p) / p.square\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "GeometricDistribution",
  "GeometricDistribution",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _initializeSlots_2(_newGeometricDistribution_0(), _p);
  }, ["p"]),
  "{ :p |\n\t\tnewGeometricDistribution().initializeSlots(p)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "GeometricDistribution",
  "GeometricDistribution",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _initializeSlots_2(_newGeometricDistribution_0(), _p);
  }, ["p"]),
  "{ :p |\n\t\tnewGeometricDistribution().initializeSlots(p)\n\t}",
);
