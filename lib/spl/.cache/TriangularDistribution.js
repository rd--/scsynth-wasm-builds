sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "TriangularDistribution",
  "triangularDistribution",
  ["self", "min", "max", "c"],
  sl.annotateFunction(function (_self, _min, _max, _c) {
    /* Statements */
    let _u = _nextRandomFloat_1(_self);
    return _if_3(
      _lessThanSign_2(
        _u,
        _solidus_2(_hyphenMinus_2(_c, _min), _hyphenMinus_2(_max, _min)),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _min,
          _sqrt_1(
            _asterisk_2(
              _asterisk_2(_u, _hyphenMinus_2(_max, _min)),
              _hyphenMinus_2(_c, _min),
            ),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(
          _max,
          _sqrt_1(
            _asterisk_2(
              _asterisk_2(_hyphenMinus_2(1n, _u), _hyphenMinus_2(_max, _min)),
              _hyphenMinus_2(_max, _c),
            ),
          ),
        );
      }, []),
    );
  }, ["self", "min", "max", "c"]),
  "{ :self :min :max :c |\n\t\tlet u = self.nextRandomFloat;\n\t\t(u < ((c - min) / (max - min))).if {\n\t\t\tmin + (u * (max - min) * (c - min)).sqrt\n\t\t} {\n\t\t\tmax - ((1 - u) * (max - min) * (max - c)).sqrt\n\t\t}\n\t}",
);

sl.addType(
  false,
  "TriangularDistribution",
  "TriangularDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["i", "c"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "TriangularDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "TriangularDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "TriangularDistribution",
);

sl.addMethodToExistingType(
  "TriangularDistribution",
  "TriangularDistribution",
  "cdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _min_1(_i_1(_self));
    let _b = _max_1(_i_1(_self));
    let _c = _c_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_x, _a),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSignEqualsSign_2(_x, _c),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidus_2(
                _asterisk_2(_hyphenMinus_2(_x, _a), _hyphenMinus_2(_x, _a)),
                _asterisk_2(_hyphenMinus_2(_b, _a), _hyphenMinus_2(_c, _a)),
              );
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _lessThanSign_2(_x, _b),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _hyphenMinus_2(
                    1n,
                    _solidus_2(
                      _asterisk_2(
                        _hyphenMinus_2(_b, _x),
                        _hyphenMinus_2(_b, _x),
                      ),
                      _asterisk_2(
                        _hyphenMinus_2(_b, _a),
                        _hyphenMinus_2(_b, _c),
                      ),
                    ),
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return 1n;
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet a = self.i.min;\n\t\tlet b = self.i.max;\n\t\tlet c = self.c;\n\t\t{ :x |\n\t\t\t(x <= a).if {\n\t\t\t\t0\n\t\t\t} {\n\t\t\t\t(x <= c).if {\n\t\t\t\t\t(x - a) * (x - a) / ((b - a) * (c - a))\n\t\t\t\t} {\n\t\t\t\t\t(x < b).if {\n\t\t\t\t\t\t1 - ((b - x) * (b - x) / ((b - a) * (b - c)))\n\t\t\t\t\t} {\n\t\t\t\t\t\t1\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "TriangularDistribution",
  "TriangularDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _min_1(_i_1(_self));
    let _b = _max_1(_i_1(_self));
    let _c = _c_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _lessThanSignEqualsSign_2(_a, _x),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_x, _c);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            _asterisk_2(2n, _hyphenMinus_2(_x, _a)),
            _asterisk_2(_hyphenMinus_2(_b, _a), _hyphenMinus_2(_c, _a)),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _ampersand_2(
              _lessThanSign_2(_c, _x),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_x, _b);
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidus_2(
                _asterisk_2(2n, _hyphenMinus_2(_b, _x)),
                _asterisk_2(_hyphenMinus_2(_b, _a), _hyphenMinus_2(_b, _c)),
              );
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          );
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet a = self.i.min;\n\t\tlet b = self.i.max;\n\t\tlet c = self.c;\n\t\t{ :x |\n\t\t\t(a <= x & { x <= c }).if {\n\t\t\t\t2 * (x - a) / ((b - a) * (c - a))\n\t\t\t} {\n\t\t\t\t(c < x & { x <= b }).if {\n\t\t\t\t\t2 * (b - x) / ((b - a) * (b - c))\n\t\t\t\t} {\n\t\t\t\t\t0\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "TriangularDistribution",
  "TriangularDistribution",
  "randomVariate",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _a = _min_1(_i_1(_self));
    let _b = _max_1(_i_1(_self));
    let _c = _c_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _triangularDistribution_4(_rng, _a, _b, _c);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet a = self.i.min;\n\t\tlet b = self.i.max;\n\t\tlet c = self.c;\n\t\t{\n\t\t\trng.triangularDistribution(a, b, c)\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Interval",
  "TriangularDistribution",
  "TriangularDistribution",
  ["m", "c"],
  sl.annotateFunction(function (_m, _c) {
    /* Statements */
    return _initializeSlots_3(_newTriangularDistribution_0(), _m, _c);
  }, ["m", "c"]),
  "{ :m :c |\n\t\tnewTriangularDistribution().initializeSlots(m, c)\n\t}",
);
