sl.addTrait("@Set", "Set");

sl.addMethodToExistingTrait(
  "@Set",
  "Set",
  "addInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    _ifTrue_2(
      _includes_2(_self, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@Set>>add!: includes item");
      }, []),
    );
    return _includeInPlace_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.includes(anObject).ifTrue {\n\t\t\tself.error('@Set>>add!: includes item')\n\t\t};\n\t\tself.include!(anObject)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Set",
  "Set",
  "collect",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _answer = _new_1(_self);
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includeInPlace_2(_answer, _aBlock_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet answer = self.new;\n\t\tself.do { :each |\n\t\t\tanswer.include!(aBlock(each))\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingTrait(
  "@Set",
  "Set",
  "isDuplicateFree",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingTrait(
  "@Set",
  "Set",
  "isEqualBy",
  ["self", "anObject", "aBlock/2"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anObject, _aBlock_2",
    ); /* Statements */
    return _ampersand_2(
      _isSet_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_size_1(_self), _size_1(_anObject)),
          sl.annotateFunction(function () {
            /* Statements */
            return _allSatisfy_2(
              _self,
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _includesBy_3(_anObject, _each, _aBlock_2);
              }, ["each"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aBlock/2"]),
  "{ :self :anObject :aBlock/2 |\n\t\tanObject.isSet & {\n\t\t\tself.size = anObject.size & {\n\t\t\t\tself.allSatisfy { :each |\n\t\t\t\t\tanObject.includesBy(each, aBlock/2)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Set",
  "Set",
  "isSet",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingTrait(
  "@Set",
  "Set",
  "occurrencesOf",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _includes_2(_self, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return 1;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0;
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.includes(anObject).if {\n\t\t\t1\n\t\t} {\n\t\t\t0\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Set",
  "Set",
  "removeInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _removeIfAbsentInPlace_3(
      _self,
      _anObject,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@Set>>remove!: item does not exist");
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.removeIfAbsent!(anObject) {\n\t\t\tself.error('@Set>>remove!: item does not exist')\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Set",
  "Set",
  "uncheckedIncludeInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _includeInPlace_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.include!(anObject)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Set",
  "Set",
  "withoutInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    _removeIfAbsentInPlace_3(
      _self,
      _anObject,
      sl.annotateFunction(function () {
      }, []),
    );
    return _self;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.removeIfAbsent!(anObject) { };\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Dictionary",
  "Set",
  "Set",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    return _Set_2(_values_1(_self), _comparator_2);
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tSet(self.values, comparator/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Dictionary",
  "Set",
  "dictionaryToSet",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    return _Set_2(_values_1(_self), _comparator_2);
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tSet(self.values, comparator/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Set",
  "Set",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    let _answer = _comparatorToSet_1(_comparator_2);
    _includeAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tlet answer = comparatorToSet(comparator/2);\n\t\tanswer.includeAll!(self);\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Set",
  "collectionToSet",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    let _answer = _comparatorToSet_1(_comparator_2);
    _includeAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tlet answer = comparatorToSet(comparator/2);\n\t\tanswer.includeAll!(self);\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Set",
  "Set",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Set_2(_self, _equalsSign_2);
  }, ["self"]),
  "{ :self |\n\t\tSet(self, =)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Set",
  "inferredSet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _allTrue_2(_self, _isImmediate_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _Set_2(_self, _equalsSignEqualsSign_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Set_2(_self, _equalsSign_2);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.allTrue(isImmediate/1).if {\n\t\t\tSet(self, ==)\n\t\t} {\n\t\t\tSet(self, =)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Set",
  "setIntersection",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    return _reduce_2(
      _collect_2(
        _self,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _Set_2(_x, _aBlock_2);
        }, ["x"]),
      ),
      _intersection_2,
    );
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tself.collect { :x |\n\t\t\tSet(x, aBlock/2)\n\t\t}.reduce(intersection/2)\n\t}",
);
