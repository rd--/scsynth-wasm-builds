sl.addTrait("@PlaneAngle", "PlaneAngle");

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "cos",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cos_1(_inRadians_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.inRadians.cos\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "dmsList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dmsList_1(_inDegrees_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.inDegrees.dmsList\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "inDegrees",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_solidus_2(_inRadians_1(_self), _pi_1(1n)), 180n);
  }, ["self"]),
  "{ :self |\n\t\tself.inRadians / 1.pi * 180\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "inGradians",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_inRadians_1(_self), 400n);
  }, ["self"]),
  "{ :self |\n\t\tself.inRadians / 400\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "inRadians",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "inRadians");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('inRadians')\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "isAcute",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSign_2(_inRadians_1(_self), _pi_1(_Fraction_2(1n, 2n)));
  }, ["self"]),
  "{ :self |\n\t\tself.inRadians < 1/2.pi\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "isFull",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isVeryClose_2(_inRadians_1(_self), _pi_1(2n));
  }, ["self"]),
  "{ :self |\n\t\tself.inRadians.isVeryClose(2.pi)\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "isObtuse",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSign_2(_inRadians_1(_self), _pi_1(_Fraction_2(1n, 2n))),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_inRadians_1(_self), _pi_1(1n));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.inRadians > 1/2.pi & {\n\t\t\tself.inRadians < 1.pi\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "isReflex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSign_2(_inRadians_1(_self), _pi_1(1n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_inRadians_1(_self), _pi_1(2n));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.inRadians > 1.pi & {\n\t\t\tself.inRadians < 2.pi\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "isRight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isVeryClose_2(_inRadians_1(_self), _pi_1(_Fraction_2(1n, 2n)));
  }, ["self"]),
  "{ :self |\n\t\tself.inRadians.isVeryClose(1/2.pi)\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "isStraight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isVeryClose_2(_inRadians_1(_self), _pi_1(1n));
  }, ["self"]),
  "{ :self |\n\t\tself.inRadians.isVeryClose(1.pi)\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "sin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sin_1(_inRadians_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.inRadians.sin\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "tan",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tan_1(_inRadians_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.inRadians.tan\n\t}",
);

sl.addMethodToExistingTrait(
  "@PlaneAngle",
  "PlaneAngle",
  "vector",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _angleVector_1(_inRadians_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.inRadians.angleVector\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "PlaneAngle",
  "PlaneAngle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quantity_2(_self, "radians");
  }, ["self"]),
  "{ :self |\n\t\tQuantity(self, 'radians')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "PlaneAngle",
  "degrees",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _radians_1(_solidus_2(_pi_1(_self), 180n));
  }, ["self"]),
  "{ :self |\n\t\t(self.pi / 180).radians\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "PlaneAngle",
  "dmsList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _b = [60n, 60n];
    return _asterisk_2(
      _mixedRadixEncode_2(
        _Float_1(_asterisk_2(_asterisk_2(_abs_1(_self), 60n), 60n)),
        _b,
      ),
      _sign_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet b = [60 60];\n\t\tFloat(self.abs * 60 * 60).mixedRadixEncode(b) * self.sign\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "PlaneAngle",
  "dmsString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dmsString_1(_dmsList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.dmsList.dmsString\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "PlaneAngle",
  "gradians",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _radians_1(_asterisk_2(_self, 400n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 400).radians\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PlaneAngle",
  "dmsList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dmsList_1(_fromDms_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.fromDms.dmsList\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PlaneAngle",
  "dmsString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_dmsList_1(_self), 3n);
    let _d = _at_2(__SplVar1, 1n);
    let _m = _at_2(__SplVar1, 2n);
    let _s = _at_2(__SplVar1, 3n);
    return _format_2("%°%′%″", [
      _integerString_1(_d),
      _integerString_1(_m),
      _decimalStringToScale_2(_s, 3n),
    ]);
  }, ["self"]),
  "{ :self |\n\t\tlet [d, m, s] = self.dmsList;\n\t\t'%°%′%″'.format(\n\t\t\t[\n\t\t\t\td.integerString,\n\t\t\t\tm.integerString,\n\t\t\t\ts.decimalStringToScale(3)\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PlaneAngle",
  "fromDms",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _numberCompose_2(_self, [
      1n,
      _solidus_2(1n, 60n),
      _solidus_2(1n, 3600n),
    ]);
  }, ["self"]),
  "{ :self |\n\t\tself.numberCompose([1, 1 / 60, 1 / 3600])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "PlaneAngle",
  "degrees",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _degrees_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(degrees/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "PlaneAngle",
  "radians",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _radians_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(radians/1)\n\t}",
);
