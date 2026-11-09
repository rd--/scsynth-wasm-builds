sl.addType(
  false,
  "HypergeometricDistribution",
  "HypergeometricDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["n", "s", "t"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "HypergeometricDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "HypergeometricDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "HypergeometricDistribution",
);

sl.addMethodToExistingType(
  "HypergeometricDistribution",
  "HypergeometricDistribution",
  "maximum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _min_2(_s_1(_self), _n_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tmin(self.s, self.n)\n\t}",
);

sl.addMethodToExistingType(
  "HypergeometricDistribution",
  "HypergeometricDistribution",
  "max",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _min_2(_s_1(_self), _n_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tmin(self.s, self.n)\n\t}",
);

sl.addMethodToExistingType(
  "HypergeometricDistribution",
  "HypergeometricDistribution",
  "minimum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_plusSign_2(_n_1(_self), _s_1(_self)), _t_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.n + self.s - self.t\n\t}",
);

sl.addMethodToExistingType(
  "HypergeometricDistribution",
  "HypergeometricDistribution",
  "min",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_plusSign_2(_n_1(_self), _s_1(_self)), _t_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.n + self.s - self.t\n\t}",
);

sl.addMethodToExistingType(
  "HypergeometricDistribution",
  "HypergeometricDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _n_1(_self);
    let _s = _s_1(_self);
    let _t = _t_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_x, _n),
        sl.annotateFunction(function () {
          /* Statements */
          return 0;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            _asterisk_2(
              _L_1(_binomial_2(_s, _x)),
              _L_1(_binomial_2(_hyphenMinus_2(_t, _s), _hyphenMinus_2(_n, _x))),
            ),
            _L_1(_binomial_2(_t, _n)),
          );
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.n;\n\t\tlet s = self.s;\n\t\tlet t = self.t;\n\t\t{ :x |\n\t\t\t(x > n).if {\n\t\t\t\t0\n\t\t\t} {\n\t\t\t\tbinomial(s, x).L\n\t\t\t\t* binomial(t - s, n - x).L\n\t\t\t\t/ binomial(t, n).L\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "HypergeometricDistribution",
  "HypergeometricDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _n_1(_self);
        let _s = _s_1(_self);
        let _t = _t_1(_self);
        let _x = 0;
        _doWhileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            let _p = _solidus_2(_s, _t);
            let _u = _nextRandomFloat_1(_rng);
            _ifTrue_2(
              _lessThanSign_2(_u, _p),
              sl.annotateFunction(function () {
                /* Statements */
                _x = _plusSign_2(_x, 1);
                return _s = _hyphenMinus_2(_s, 1);
              }, []),
            );
            _p = _hyphenMinus_2(_p, 1);
            return _n = _hyphenMinus_2(_n, 1);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_n, 0);
          }, []),
        );
        return _x;
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\t{\n\t\t\tlet n = self.n;\n\t\t\tlet s = self.s;\n\t\t\tlet t = self.t;\n\t\t\tlet x = 0;\n\t\t\t{\n\t\t\t\tlet p = s / t;\n\t\t\t\tlet u = rng.nextRandomFloat;\n\t\t\t\t(u < p).ifTrue {\n\t\t\t\t\tx := x + 1;\n\t\t\t\t\ts := s - 1\n\t\t\t\t};\n\t\t\t\tp := p - 1;\n\t\t\t\tn := n - 1\n\t\t\t}.doWhileTrue {\n\t\t\t\tn > 0\n\t\t\t};\n\t\t\tx\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Integer",
  "HypergeometricDistribution",
  "HypergeometricDistribution",
  ["n", "s", "t"],
  sl.annotateFunction(function (_n, _s, _t) {
    /* Statements */
    return _initializeSlots_4(_newHypergeometricDistribution_0(), _n, _s, _t);
  }, ["n", "s", "t"]),
  "{ :n :s :t |\n\t\tnewHypergeometricDistribution().initializeSlots(n, s, t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "HypergeometricDistribution",
  "HypergeometricDistribution",
  ["n", "s", "t"],
  sl.annotateFunction(function (_n, _s, _t) {
    /* Statements */
    return _initializeSlots_4(_newHypergeometricDistribution_0(), _n, _s, _t);
  }, ["n", "s", "t"]),
  "{ :n :s :t |\n\t\tnewHypergeometricDistribution().initializeSlots(n, s, t)\n\t}",
);
