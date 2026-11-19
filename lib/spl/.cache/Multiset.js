sl.addType(
  false,
  "Multiset",
  "Multiset",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Do",
    "@Collection",
    "@Add",
    "@Remove",
    "@Unordered",
  ],
  ["valuesAndCounts"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Multiset",
);

sl.copyTraitMethodsToType(
  "@New",
  "Multiset",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Multiset",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Multiset",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Multiset",
);

sl.copyTraitMethodsToType(
  "@Do",
  "Multiset",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "Multiset",
);

sl.copyTraitMethodsToType(
  "@Add",
  "Multiset",
);

sl.copyTraitMethodsToType(
  "@Remove",
  "Multiset",
);

sl.copyTraitMethodsToType(
  "@Unordered",
  "Multiset",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "IdentitySet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _IdentitySet_1(_keys_1(_valuesAndCounts_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tIdentitySet(self.valuesAndCounts.keys)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "multisetToIdentitySet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _IdentitySet_1(_keys_1(_valuesAndCounts_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tIdentitySet(self.valuesAndCounts.keys)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tself.do { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "multitsetToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tself.do { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "Map",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIdentityMultiset_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _valuesAndCounts_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "multisetToMap");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIdentityMultiset.if {\n\t\t\tself.valuesAndCounts\n\t\t} {\n\t\t\tself.error('multisetToMap')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "multisetToMap",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIdentityMultiset_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _valuesAndCounts_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "multisetToMap");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIdentityMultiset.if {\n\t\t\tself.valuesAndCounts\n\t\t} {\n\t\t\tself.error('multisetToMap')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "Set",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Set_2(_keys_1(_valuesAndCounts_1(_self)), _comparator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tSet(\n\t\t\tself.valuesAndCounts.keys,\n\t\t\tself.comparator\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "multisetToSet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Set_2(_keys_1(_valuesAndCounts_1(_self)), _comparator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tSet(\n\t\t\tself.valuesAndCounts.keys,\n\t\t\tself.comparator\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "addInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _addWithOccurrencesInPlace_3(_self, _anObject, 1n);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.addWithOccurrences!(anObject, 1L)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "addWithOccurrencesInPlace",
  ["self", "anObject", "anInteger"],
  sl.annotateFunction(function (_self, _anObject, _anInteger) {
    /* Statements */
    return _uncheckedAddWithOccurrences_3(_self, _anObject, _anInteger);
  }, ["self", "anObject", "anInteger"]),
  "{ :self :anObject :anInteger |\n\t\tself.uncheckedAddWithOccurrences(anObject, anInteger)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "associations",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _associations_1(_valuesAndCounts_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.valuesAndCounts.associations\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "comparator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _comparator_1(_valuesAndCounts_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.valuesAndCounts.comparator\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "countsAndElements",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _associationsDo_2(
      _valuesAndCounts_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, [_key_1(_each), _value_1(_each)]);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tself.valuesAndCounts.associationsDo { :each |\n\t\t\tanswer.add!([each.key, each.value])\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "cumulativeCounts",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _s = _solidus_2(_size_1(_self), 100.0);
    let _n = 0.0;
    return _collect_2(
      _sortedCounts_1(_self),
      sl.annotateFunction(function (_a) {
        /* Statements */
        _n = _plusSign_2(_n, _key_1(_a));
        return _hyphenMinusGreaterThanSign_2(
          _solidus_2(_n, _round_2(_s, 0.1)),
          _value_1(_a),
        );
      }, ["a"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet s = self.size / 100.0;\n\t\tlet n = 0.0;\n\t\tself.sortedCounts.collect { :a |\n\t\t\tn := n + a.key;\n\t\t\t(n / s.round(0.1)) -> a.value\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _associationsDo_2(
      _valuesAndCounts_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _timesRepeat_2(
          _value_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _aBlock_1(_key_1(_each));
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.valuesAndCounts.associationsDo { :each |\n\t\t\teach.value.timesRepeat {\n\t\t\t\taBlock(each.key)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "elementsAndCounts",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _associationsDo_2(
      _valuesAndCounts_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, [_key_1(_each), _value_1(_each)]);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tself.valuesAndCounts.associationsDo { :each |\n\t\t\tanswer.add!([each.key, each.value])\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "includes",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _includesIndex_2(_valuesAndCounts_1(_self), _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.valuesAndCounts.includesIndex(anObject)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "intersection",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let _answer = _new_1(_self);
    _do_2(
      _associations_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _x = _key_1(_each);
        let _i = _value_1(_each);
        let _j = _occurrencesOf_2(_operand, _x);
        let _k = _min_2(_i, _j);
        return _ifTrue_2(
          _greaterThanSign_2(_k, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addWithOccurrencesInPlace_3(_answer, _x, _k);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tlet answer = self.new;\n\t\tself.associations.do { :each |\n\t\t\tlet x = each.key;\n\t\t\tlet i = each.value;\n\t\t\tlet j = operand.occurrencesOf(x);\n\t\t\tlet k = i.min(j);\n\t\t\t(k > 0L).ifTrue {\n\t\t\t\tanswer.addWithOccurrences!(x, k)\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "isEqual",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _ampersand_2(
      _isMultiset_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_size_1(_self), _size_1(_operand)),
          sl.annotateFunction(function () {
            /* Statements */
            return _associationsAllSatisfy_2(
              _valuesAndCounts_1(_self),
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _equalsSign_2(
                  _occurrencesOf_2(_operand, _key_1(_each)),
                  _value_1(_each),
                );
              }, ["each"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isMultiset & {\n\t\t\tself.size = operand.size & {\n\t\t\t\tself.valuesAndCounts.associationsAllSatisfy { :each |\n\t\t\t\t\toperand.occurrencesOf(each.key) = each.value\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "equalsSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _ampersand_2(
      _isMultiset_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_size_1(_self), _size_1(_operand)),
          sl.annotateFunction(function () {
            /* Statements */
            return _associationsAllSatisfy_2(
              _valuesAndCounts_1(_self),
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _equalsSign_2(
                  _occurrencesOf_2(_operand, _key_1(_each)),
                  _value_1(_each),
                );
              }, ["each"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isMultiset & {\n\t\t\tself.size = operand.size & {\n\t\t\t\tself.valuesAndCounts.associationsAllSatisfy { :each |\n\t\t\t\t\toperand.occurrencesOf(each.key) = each.value\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "isEqualityMultiset",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSignEqualsSign_2(_comparator_1(_self), _equalsSign_2);
  }, ["self"]),
  "{ :self |\n\t\tself.comparator == =\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "isIdentityMultiset",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSignEqualsSign_2(
      _comparator_1(_self),
      _equalsSignEqualsSign_2,
    );
  }, ["self"]),
  "{ :self |\n\t\tself.comparator == ==\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "keySort",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortedElements_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.sortedElements\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "maximum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reduce_2(_indices_1(_valuesAndCounts_1(_self)), _max_2);
  }, ["self"]),
  "{ :self |\n\t\tself.valuesAndCounts.indices.reduce(max/2)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "max",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reduce_2(_indices_1(_valuesAndCounts_1(_self)), _max_2);
  }, ["self"]),
  "{ :self |\n\t\tself.valuesAndCounts.indices.reduce(max/2)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "minimum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reduce_2(_indices_1(_valuesAndCounts_1(_self)), _min_2);
  }, ["self"]),
  "{ :self |\n\t\tself.valuesAndCounts.indices.reduce(min/2)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "min",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reduce_2(_indices_1(_valuesAndCounts_1(_self)), _min_2);
  }, ["self"]),
  "{ :self |\n\t\tself.valuesAndCounts.indices.reduce(min/2)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "occurrencesOf",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _atIfAbsent_3(
      _valuesAndCounts_1(_self),
      _anObject,
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.valuesAndCounts.atIfAbsent(anObject) {\n\t\t\t0L\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "postCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _valuesAndCountsMutateInPlace_2(
      _self,
      _copy_1(_valuesAndCounts_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.valuesAndCounts := self.valuesAndCounts.copy\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "postCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _valuesAndCountsMutateInPlace_2(
      _self,
      _copy_1(_valuesAndCounts_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.valuesAndCounts := self.valuesAndCounts.copy\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "randomChoice",
  ["self", "r", "shape"],
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    let _e = _keys_1(_valuesAndCounts_1(_self));
    let _w = _values_1(_valuesAndCounts_1(_self));
    return _randomWeightedChoice_4(_r, _e, _w, _shape);
  }, ["self", "r", "shape"]),
  "{ :self :r :shape |\n\t\tlet e = self.valuesAndCounts.keys;\n\t\tlet w = self.valuesAndCounts.values;\n\t\tr.randomWeightedChoice(e, w, shape)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "removeAllInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _removeAllInPlace_1(_valuesAndCounts_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.valuesAndCounts.removeAll!\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "removeIfAbsentInPlace",
  ["self", "oldObject", "whenAbsent/0"],
  sl.annotateFunction(function (_self, _oldObject, _whenAbsent_0) {
    sl.splArityCheck(
      _whenAbsent_0,
      0,
      "Block definition: _self, _oldObject, _whenAbsent_0",
    ); /* Statements */
    _if_3(
      _includes_2(_self, _oldObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _count = _at_2(_valuesAndCounts_1(_self), _oldObject);
        return _if_3(
          _equalsSign_2(_count, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _removeKeyInPlace_2(_valuesAndCounts_1(_self), _oldObject);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _putInPlace_3(
              _valuesAndCounts_1(_self),
              _oldObject,
              _hyphenMinus_2(_count, 1n),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _whenAbsent_0();
      }, []),
    );
    return _oldObject;
  }, ["self", "oldObject", "whenAbsent/0"]),
  "{ :self :oldObject :whenAbsent/0 |\n\t\tself.includes(oldObject).if {\n\t\t\tlet count = self.valuesAndCounts[oldObject];\n\t\t\t(count = 1L).if {\n\t\t\t\tself.valuesAndCounts.removeKey!(oldObject)\n\t\t\t} {\n\t\t\t\tself.valuesAndCounts[oldObject] := count - 1L\n\t\t\t}\n\t\t} {\n\t\t\twhenAbsent()\n\t\t};\n\t\toldObject\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _tally = 0n;
    _do_2(
      _valuesAndCounts_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _tally = _plusSign_2(_tally, _each);
      }, ["each"]),
    );
    return _tally;
  }, ["self"]),
  "{ :self |\n\t\tlet tally = 0L;\n\t\tself.valuesAndCounts.do { :each |\n\t\t\ttally := tally + each\n\t\t};\n\t\ttally\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "sortedCounts",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    return _sortByInPlace_2(
      _associationsSwapped_1(_valuesAndCounts_1(_self)),
      _aBlock_2,
    );
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tself\n\t\t.valuesAndCounts\n\t\t.associationsSwapped\n\t\t.sortBy!(aBlock/2)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "sortedCounts",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortedCounts_2(_self, _succeeds_2);
  }, ["self"]),
  "{ :self |\n\t\tself.sortedCounts(succeeds/2)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "sortedElements",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortByOnInPlace_3(
      _associations_1(_valuesAndCounts_1(_self)),
      _precedes_2,
      _key_1,
    );
  }, ["self"]),
  "{ :self |\n\t\tself\n\t\t.valuesAndCounts\n\t\t.associations\n\t\t.sortByOn!(precedes/2, key/1)\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "species",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_unused) {
      /* Statements */
      return _comparatorToMultiset_1(_comparator_1(_self));
    }, ["unused"]);
  }, ["self"]),
  "{ :self |\n\t\t{ :unused |\n\t\t\tself.comparator.comparatorToMultiset\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "sum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifEmpty_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "sum: empty");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _sum = 0n;
        _withIndexDo_2(
          _valuesAndCounts_1(_self),
          sl.annotateFunction(function (_count, _value) {
            /* Statements */
            return _sum = _plusSign_2(_sum, _asterisk_2(_value, _count));
          }, ["count", "value"]),
        );
        return _sum;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.ifEmpty {\n\t\t\tself.error('sum: empty')\n\t\t} {\n\t\t\tlet sum = 0L;\n\t\t\tself.valuesAndCounts.withIndexDo { :count :value |\n\t\t\t\tsum := sum + (value * count)\n\t\t\t};\n\t\t\tsum\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "uncheckedAddWithOccurrences",
  ["self", "anObject", "anInteger"],
  sl.annotateFunction(function (_self, _anObject, _anInteger) {
    /* Statements */
    let _dictionary = _valuesAndCounts_1(_self);
    _if_3(
      _includesIndex_2(_dictionary, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(
          _dictionary,
          _anObject,
          _plusSign_2(_at_2(_dictionary, _anObject), _anInteger),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_dictionary, _anObject, _anInteger);
      }, []),
    );
    return _anObject;
  }, ["self", "anObject", "anInteger"]),
  "{ :self :anObject :anInteger |\n\t\tlet dictionary = self.valuesAndCounts;\n\t\tdictionary.includesIndex(anObject).if {\n\t\t\tdictionary[anObject] := dictionary[anObject] + anInteger\n\t\t} {\n\t\t\tdictionary[anObject] := anInteger\n\t\t};\n\t\tanObject\n\t}",
);

sl.addMethodToExistingType(
  "Multiset",
  "Multiset",
  "valueSort",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortByOnInPlace_3(_associations_1(_self), _precedes_2, _value_1);
  }, ["self"]),
  "{ :self |\n\t\tself.associations.sortByOn!(precedes/2, value/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Dictionary",
  "Multiset",
  "Multiset",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newMultiset_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewMultiset().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Dictionary",
  "Multiset",
  "dictionaryToMultiset",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newMultiset_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewMultiset().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Dictionary",
  "Multiset",
  "Multiset",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _error_2(_self, "Multiset/2: not defined at @Dictionary");
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tself.error('Multiset/2: not defined at @Dictionary')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Multiset",
  "assocationListToMultiset",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dictionaryToMultiset_1(_assocationListToDicionary_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.assocationListToDicionary.dictionaryToMultiset\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Multiset",
  "inferredMultiset",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _allTrue_2(_self, _isImmediate_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _Multiset_2(_self, _equalsSignEqualsSign_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Multiset_2(_self, _equalsSign_2);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.allTrue(isImmediate/1).if {\n\t\t\tMultiset(self, ==)\n\t\t} {\n\t\t\tMultiset(self, =)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Multiset",
  "sortedCounts",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    return _sortedCounts_1(_Multiset_2(_self, _comparator_2));
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tMultiset(self, comparator/2).sortedCounts\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Multiset",
  "sortedElements",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    return _sortedElements_1(_Multiset_2(_self, _comparator_2));
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tMultiset(self, comparator/2).sortedElements\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Multiset",
  "comparatorToMultiset",
  ["comparator/2"],
  sl.annotateFunction(function (_comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _comparator_2",
    ); /* Statements */
    return _Multiset_1(_comparatorToDictionary_1(_comparator_2));
  }, ["comparator/2"]),
  "{ :comparator/2 |\n\t\tMultiset(\n\t\t\tcomparatorToDictionary(comparator/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Multiset",
  "Multiset",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    _ifTrue_2(
      _isDictionary_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "collectionToMultiset: not defined at @Dictionary",
        );
      }, []),
    );
    let _answer = _comparatorToMultiset_1(_comparator_2);
    _addAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tself.isDictionary.ifTrue {\n\t\t\tself.error('collectionToMultiset: not defined at @Dictionary')\n\t\t};\n\t\tlet answer = comparatorToMultiset(comparator/2);\n\t\tanswer.addAll!(self);\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Multiset",
  "collectionToMultiset",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    _ifTrue_2(
      _isDictionary_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "collectionToMultiset: not defined at @Dictionary",
        );
      }, []),
    );
    let _answer = _comparatorToMultiset_1(_comparator_2);
    _addAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tself.isDictionary.ifTrue {\n\t\t\tself.error('collectionToMultiset: not defined at @Dictionary')\n\t\t};\n\t\tlet answer = comparatorToMultiset(comparator/2);\n\t\tanswer.addAll!(self);\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Multiset",
  "Multiset",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Multiset_2(_self, _equalsSign_2);
  }, ["self"]),
  "{ :self |\n\t\tMultiset(self, =)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Multiset",
  "histogramOf",
  ["self", "comparator/2", "aBlock/1"],
  sl.annotateFunction(function (_self, _comparator_2, _aBlock_1) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2, _aBlock_1",
    );
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _comparator_2, _aBlock_1",
    ); /* Statements */
    let _answer = _comparatorToMultiset_1(_comparator_2);
    _collectIntoInPlace_3(_self, _aBlock_1, _answer);
    return _answer;
  }, ["self", "comparator/2", "aBlock/1"]),
  "{ :self :comparator/2 :aBlock/1 |\n\t\tlet answer = comparatorToMultiset(comparator/2);\n\t\tself.collectInto!(aBlock/1, answer);\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Multiset",
  "inferredMultiset",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _allTrue_2(_self, _isImmediate_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _Multiset_2(_self, _equalsSignEqualsSign_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Multiset_2(_self, _equalsSign_2);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.allTrue(isImmediate/1).if {\n\t\t\tMultiset(self, ==)\n\t\t} {\n\t\t\tMultiset(self, =)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Multiset",
  "commonest",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    let _byCount = _sortedCounts_1(_Multiset_2(_self, _comparator_2));
    let _count = _key_1(_first_1(_byCount));
    return _collect_2(
      _select_2(
        _byCount,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _equalsSign_2(_key_1(_each), _count);
        }, ["each"]),
      ),
      _value_1,
    );
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tlet byCount = Multiset(self, comparator/2).sortedCounts;\n\t\tlet count = byCount.first.key;\n\t\tbyCount.select { :each |\n\t\t\teach.key = count\n\t\t}.collect(value/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Multiset",
  "commonest",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _commonest_2(_self, _equalsSign_2);
  }, ["self"]),
  "{ :self |\n\t\tself.commonest(=)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Multiset",
  "counts",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    return _sortedElements_1(_Multiset_2(_self, _comparator_2));
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tMultiset(self, comparator/2).sortedElements\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Multiset",
  "counts",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _counts_2(_self, _equalsSign_2);
  }, ["self"]),
  "{ :self |\n\t\tself.counts(=)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Multiset",
  "multisetIntersection",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    return _reduce_2(
      _collect_2(
        _self,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _Multiset_2(_x, _comparator_2);
        }, ["x"]),
      ),
      _intersection_2,
    );
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tself.collect { :x |\n\t\t\tMultiset(x, comparator/2)\n\t\t}.reduce(intersection/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Multiset",
  "counts",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _counts_1(_characters_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.characters.counts\n\t}",
);
