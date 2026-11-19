sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "DiscreteUniformDistribution",
  "discreteUniformDistribution",
  ["self", "a", "b"],
  sl.annotateFunction(function (_self, _a, _b) {
    /* Statements */
    let _u = _if_3(
      _isList_1(_a),
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMark_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _nextRandomFloat_1(_self);
          }, []),
          _size_1(_a),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _nextRandomFloat_1(_self);
      }, []),
    );
    return _floor_1(
      _plusSign_2(_asterisk_2(_u, _plusSign_2(_hyphenMinus_2(_b, _a), 1n)), _a),
    );
  }, ["self", "a", "b"]),
  "{ :self :a :b |\n\t\tlet u = a.isList.if {\n\t\t\t{ self.nextRandomFloat } ! a.size\n\t\t} {\n\t\t\tself.nextRandomFloat\n\t\t};\n\t\t(u * (b - a + 1) + a).floor\n\t}",
);

sl.addType(
  false,
  "DiscreteUniformDistribution",
  "DiscreteUniformDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["a", "b"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "DiscreteUniformDistribution",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "DiscreteUniformDistribution",
);

sl.copyTraitMethodsToType(
  "@ProbabilityDistribution",
  "DiscreteUniformDistribution",
);

sl.addMethodToExistingType(
  "DiscreteUniformDistribution",
  "DiscreteUniformDistribution",
  "randomVariate",
  ["self", "r", "shape"],
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _discreteUniformDistribution_3(_r, _a_1(_self), _b_1(_self));
      }, []),
      _shape,
    );
  }, ["self", "r", "shape"]),
  "{ :self :r :shape |\n\t\t{\n\t\t\tr.discreteUniformDistribution(self.a, self.b)\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "DiscreteUniformDistribution",
  "DiscreteUniformDistribution",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(
      _if_3(
        _isVector_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _self;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _transpose_1(_self);
        }, []),
      ),
      2n,
    );
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    return _initializeSlots_3(_newDiscreteUniformDistribution_0(), _a, _b);
  }, ["self"]),
  "{ :self |\n\t\tlet [a, b] = self.isVector.if {\n\t\t\tself\n\t\t} {\n\t\t\tself.transpose\n\t\t};\n\t\tnewDiscreteUniformDistribution().initializeSlots(a, b)\n\t}",
);
