sl.addType(
  false,
  "FRatioDistribution",
  "FRatioDistribution",
  ["@Object"],
  ["n", "m"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "FRatioDistribution",
);

sl.addMethodToExistingType(
  "FRatioDistribution",
  "FRatioDistribution",
  "randomVariate",
  ["self", "r", "shape"],
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    let _n = _randomVariate_3(
      _ChiSquareDistribution_1(_n_1(_self)),
      _r,
      _shape,
    );
    let _d = _randomVariate_3(
      _ChiSquareDistribution_1(_m_1(_self)),
      _r,
      _shape,
    );
    return _asterisk_2(
      _solidus_2(_n, _d),
      _solidus_2(_m_1(_self), _n_1(_self)),
    );
  }, ["self", "r", "shape"]),
  "{ :self :r :shape |\n\t\tlet n = ChiSquareDistribution(self.n).randomVariate(r, shape);\n\t\tlet d = ChiSquareDistribution(self.m).randomVariate(r, shape);\n\t\t(n / d) * (self.m / self.n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FRatioDistribution",
  "FRatioDistribution",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _initializeSlots_3(_newFRatioDistribution_0(), _n, _m);
  }, ["n", "m"]),
  "{ :n :m |\n\t\tnewFRatioDistribution().initializeSlots(n, m)\n\t}",
);
