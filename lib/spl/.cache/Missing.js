sl.addType(
  false,
  "Missing",
  "Missing",
  ["@Object", "@Store", "@Equal"],
  ["reasonMissing", "value"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Missing",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Missing",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Missing",
);

sl.addMethodToExistingType(
  "Missing",
  "Missing",
  "Float",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return NaN;
  }, ["unused"]),
  "{ :unused |\n\t\tNaN\n\t}",
);

sl.addMethodToExistingType(
  "Missing",
  "Missing",
  "F",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return NaN;
  }, ["unused"]),
  "{ :unused |\n\t\tNaN\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Missing",
  "Missing",
  ["aString", "anObject"],
  sl.annotateFunction(function (_aString, _anObject) {
    /* Statements */
    return _initializeSlots_3(_newMissing_0(), _aString, _anObject);
  }, ["aString", "anObject"]),
  "{ :aString :anObject |\n\t\tnewMissing().initializeSlots(aString, anObject)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Missing",
  "Missing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Missing_2(_self, null);
  }, ["self"]),
  "{ :self |\n\t\tMissing(self, nil)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Missing",
  "deepDeleteMissing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _deleteMissing_2(_self, Infinity);
  }, ["self"]),
  "{ :self |\n\t\tself.deleteMissing(Infinity)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Missing",
  "deleteMissing",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _reject_2(_self, _isMissing_1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _reject_2(
          _collect_2(
            _self,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _if_3(
                _isCollection_1(_each),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _deleteMissing_2(_each, _hyphenMinus_2(_n, 1n));
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _each;
                }, []),
              );
            }, ["each"]),
          ),
          _isMissing_1,
        );
      }, []),
    );
  }, ["self", "n"]),
  "{ :self :n |\n\t\t(n = 1).if {\n\t\t\tself.reject(isMissing/1)\n\t\t} {\n\t\t\tself.collect { :each |\n\t\t\t\teach.isCollection.if {\n\t\t\t\t\teach.deleteMissing(n - 1)\n\t\t\t\t} {\n\t\t\t\t\teach\n\t\t\t\t}\n\t\t\t}.reject(isMissing/1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Missing",
  "deleteMissing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _deleteMissing_2(_self, 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.deleteMissing(1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Nil",
  "Missing",
  "isMissing",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Nil",
  "Missing",
  "reasonMissing",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "Unknown";
  }, ["unused"]),
  "{ :unused |\n\t\t'Unknown'\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Missing",
  "isMissing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNaN_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.isNaN\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Missing",
  "reasonMissing",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "NaN";
  }, ["unused"]),
  "{ :unused |\n\t\t'NaN'\n\t}",
);
