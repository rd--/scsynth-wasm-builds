sl.addTrait("@ProbabilityDistribution", "ProbabilityDistribution");

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "cdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "cdf");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('cdf')\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "cumulativeDistributionFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "cdf");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('cdf')\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "cdf",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _cdf_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet f/1 = self.cdf;\n\t\tf(x)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "cumulativeDistributionFunction",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _cdf_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet f/1 = self.cdf;\n\t\tf(x)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "cumulativeDistributionFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cdf_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.cdf\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "hazardFunction",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _hazardFunction_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet f/1 = self.hazardFunction;\n\t\tf(x)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "inverseCdf",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _inverseCdf_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet f/1 = self.inverseCdf;\n\t\tf(x)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "inverseSurvivalFunction",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _inverseSurvivalFunction_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet f/1 = self.inverseSurvivalFunction;\n\t\tf(x)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "pdf");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('pdf')\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "probabilityDensityFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "pdf");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('pdf')\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "pdf",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _pdf_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet f/1 = self.pdf;\n\t\tf(x)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "probabilityDensityFunction",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _pdf_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet f/1 = self.pdf;\n\t\tf(x)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "probabilityDensityFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pdf_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.pdf\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "quantileFunction",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _quantileFunction_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet f/1 = self.quantileFunction;\n\t\tf(x)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "survivalFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = _cdf_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _hyphenMinus_2(1n, _f_1(_x));
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet f/1 = self.cdf;\n\t\t{ :x |\n\t\t\t1 - f(x)\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@ProbabilityDistribution",
  "ProbabilityDistribution",
  "survivalFunction",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _survivalFunction_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet f/1 = self.survivalFunction;\n\t\tf(x)\n\t}",
);
