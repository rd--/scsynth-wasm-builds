sl.addTrait("@New", "New");

sl.addMethodToExistingTrait(
  "@New",
  "New",
  "new",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    let _f_1 = _species_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_aNumber);
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tlet f/1 = self.species;\n\t\tf(aNumber)\n\t}",
);

sl.addMethodToExistingTrait(
  "@New",
  "New",
  "new",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _new_2(_self, 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.new(0)\n\t}",
);

sl.addMethodToExistingTrait(
  "@New",
  "New",
  "newFrom",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    let _size = _size_1(_aCollection);
    let _answer = _new_2(_self, _size);
    _fillFromInPlace_2(_answer, _aCollection);
    return _answer;
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\tlet size = aCollection.size;\n\t\tlet answer = self.new(size);\n\t\tanswer.fillFrom!(aCollection);\n\t\tanswer\n\t}",
);

sl.addMethodToExistingTrait(
  "@New",
  "New",
  "newOfSize",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    let _answer = _new_2(_self, _aNumber);
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_size_1(_answer), _aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _extendToSizeInPlace_2(_answer, _aNumber);
      }, []),
    );
    return _answer;
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tlet answer = self.new(aNumber);\n\t\t(answer.size != aNumber).ifTrue {\n\t\t\tanswer.extendToSize!(aNumber)\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingTrait(
  "@New",
  "New",
  "species",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "species");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('species')\n\t}",
);
