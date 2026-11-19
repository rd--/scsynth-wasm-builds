sl.addType(
  false,
  "SomRandom",
  "SomRandom",
  ["@Object"],
  ["seed"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "SomRandom",
);

sl.addMethodToExistingType(
  "SomRandom",
  "SomRandom",
  "next",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seedMutateInPlace_2(
      _self,
      _bitAnd_2(
        _plusSign_2(_asterisk_2(_seed_1(_self), 1309n), 13849n),
        65535n,
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.seed := ((self.seed * 1309) + 13849).bitAnd(65535)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "SomRandom",
  "SomRandom",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeSlots_2(_newSomRandom_0(), 74755n);
  }, []),
  "{\n\t\tnewSomRandom().initializeSlots(74755)\n\t}",
);
