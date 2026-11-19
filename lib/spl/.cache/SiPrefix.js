sl.extendTypeOrTraitWithMethod(
  "String",
  "SiPrefix",
  "isSiPrefix",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includes_2(_siPrefixList_1(_system), _self);
  }, ["self"]),
  "{ :self |\n\t\tsystem.siPrefixList.includes(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "SiPrefix",
  "siPrefixList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "siPrefixList",
      sl.annotateFunction(function () {
        /* Statements */
        return [
          "centi",
          "deca",
          "deci",
          "hecto",
          "giga",
          "mega",
          "kilo",
          "micro",
          "milli",
          "nano",
          "pico",
          "terra",
        ];
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('siPrefixList') {\n\t\t\t[\n\t\t\t\t'centi' 'deca' 'deci' 'hecto' 'giga'\n\t\t\t\t'mega' 'kilo' 'micro' 'milli' 'nano'\n\t\t\t\t'pico' 'terra'\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SiPrefix",
  "centi",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -2n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E-2\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Quantity",
  "SiPrefix",
  "centi",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -2n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E-2\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SiPrefix",
  "deca",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 1n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Quantity",
  "SiPrefix",
  "deca",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 1n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SiPrefix",
  "deci",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -1n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E-1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Quantity",
  "SiPrefix",
  "deci",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -1n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E-1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SiPrefix",
  "giga",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 9n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E9\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Quantity",
  "SiPrefix",
  "giga",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 9n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E9\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SiPrefix",
  "hecto",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 2n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E2\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Quantity",
  "SiPrefix",
  "hecto",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 2n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E2\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SiPrefix",
  "kilo",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 3n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E3\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Quantity",
  "SiPrefix",
  "kilo",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 3n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E3\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SiPrefix",
  "mega",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 6n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E6\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Quantity",
  "SiPrefix",
  "mega",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 6n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E6\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SiPrefix",
  "micro",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -6n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E-6\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Quantity",
  "SiPrefix",
  "micro",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -6n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E-6\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SiPrefix",
  "milli",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -3n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E-3\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Quantity",
  "SiPrefix",
  "milli",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -3n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E-3\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SiPrefix",
  "nano",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -9n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E-9\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Quantity",
  "SiPrefix",
  "nano",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -9n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E-9\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SiPrefix",
  "pico",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -12n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E-12\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Quantity",
  "SiPrefix",
  "pico",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, -12n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E-12\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "SiPrefix",
  "terra",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 12n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E12\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Quantity",
  "SiPrefix",
  "terra",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _times_2(1n, _power_2(10n, 12n)));
  }, ["self"]),
  "{ :self |\n\t\tself * 1E12\n\t}",
);
