/*  Requires: List  */

sl.addType(
  false,
  "SortedSet",
  "SortedSet",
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
    "@Set",
  ],
  ["sortedList"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "SortedSet",
);

sl.copyTraitMethodsToType(
  "@New",
  "SortedSet",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "SortedSet",
);

sl.copyTraitMethodsToType(
  "@Store",
  "SortedSet",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "SortedSet",
);

sl.copyTraitMethodsToType(
  "@Do",
  "SortedSet",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "SortedSet",
);

sl.copyTraitMethodsToType(
  "@Add",
  "SortedSet",
);

sl.copyTraitMethodsToType(
  "@Remove",
  "SortedSet",
);

sl.copyTraitMethodsToType(
  "@Set",
  "SortedSet",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_sortedList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.sortedList.List\n\t}",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "sortedSetToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_sortedList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.sortedList.List\n\t}",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "addInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    let _sortedList = _sortedList_1(_self);
    return _if_3(
      _includes_2(_sortedList, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "add: item already present", [_anObject]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_sortedList, _anObject);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tlet sortedList = self.sortedList;\n\t\tsortedList.includes(anObject).if {\n\t\t\tself.error('add: item already present', [anObject])\n\t\t} {\n\t\t\tsortedList.add!(anObject)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "collect",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _SortedSet_1(_collect_2(_sortedList_1(_self), _aBlock_1));
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tSortedSet(\n\t\t\tself.sortedList.collect(aBlock/1)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _do_2(_sortedList_1(_self), _aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.sortedList.do(aBlock/1)\n\t}",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "includeInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _addIfNotPresentInPlace_2(_sortedList_1(_self), _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.sortedList.addIfNotPresent!(anObject)\n\t}",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "includes",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _includes_2(_sortedList_1(_self), _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.sortedList.includes(anObject)\n\t}",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "postCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortedListMutateInPlace_2(_self, _copy_1(_sortedList_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.sortedList := self.sortedList.copy\n\t}",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "removeAllInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _removeAllInPlace_1(_sortedList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.sortedList.removeAll!\n\t}",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "removeIfAbsentInPlace",
  ["self", "anObject", "aBlock/0"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _anObject, _aBlock_0",
    ); /* Statements */
    return _removeIfAbsentInPlace_3(_sortedList_1(_self), _anObject, _aBlock_0);
  }, ["self", "anObject", "aBlock/0"]),
  "{ :self :anObject :aBlock/0 |\n\t\tself.sortedList.removeIfAbsent!(anObject, aBlock/0)\n\t}",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_sortedList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.sortedList.size\n\t}",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "species",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _emptySpecies_1(_SortedSet_0);
  }, ["unused"]),
  "{ :unused |\n\t\tSortedSet/0.emptySpecies\n\t}",
);

sl.addMethodToExistingType(
  "SortedSet",
  "SortedSet",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("SortedSet([%])", [
      _commaSeparated_1(
        _collect_2(_collection_1(_sortedList_1(_self)), _storeString_1),
      ),
    ]);
  }, ["self"]),
  "{ :self |\n\t\t'SortedSet([%])'.format(\n\t\t\t[\n\t\t\t\tself\n\t\t\t\t.sortedList\n\t\t\t\t.collection\n\t\t\t\t.collect(storeString/1)\n\t\t\t\t.commaSeparated\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "SortedSet",
  "SortedSet",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeSlots_2(
      _newSortedSet_0(),
      _SortedList_2([], _precedes_2),
    );
  }, []),
  "{\n\t\tnewSortedSet().initializeSlots(\n\t\t\tSortedList([], precedes/2)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "SortedSet",
  "SortedSet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _SortedSet_0();
    _includeAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = SortedSet();\n\t\tanswer.includeAll!(self);\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SortedSet",
  "union",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_unionInto_2(_self, _SortedSet_0()));
  }, ["self"]),
  "{ :self |\n\t\tself.unionInto(\n\t\t\tSortedSet()\n\t\t).List\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SortedSet",
  "union",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _union_1([_self, _aCollection]);
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\t[self, aCollection].union\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SortedSet",
  "unionInto",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includeAllInPlace_2(_aCollection, _each);
      }, ["each"]),
    );
    return _aCollection;
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\tself.do { :each |\n\t\t\taCollection.includeAll!(each)\n\t\t};\n\t\taCollection\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "SortedSet",
  "comparatorToSet",
  ["comparator/2"],
  sl.annotateFunction(function (_comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _comparator_2",
    ); /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSignEqualsSign_2(_comparator_2, _equalsSign_2);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _SortedSet_0();
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSignEqualsSign_2(
            _comparator_2,
            _equalsSignEqualsSign_2,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _IdentitySet_0();
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_comparator_2, "comparatorToSet");
        }, []),
      ),
    ]);
  }, ["comparator/2"]),
  "{ :comparator/2 |\n\t\t[\n\t\t\t{ comparator/2 == = } -> { SortedSet() },\n\t\t\t{ comparator/2 == == } -> { IdentitySet() },\n\t\t\t{ true } -> {\n\t\t\t\tcomparator/2.error('comparatorToSet')\n\t\t\t}\n\t\t].which\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "SortedSet",
  "comparatorToSetOrList",
  ["comparator/2"],
  sl.annotateFunction(function (_comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _comparator_2",
    ); /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSignEqualsSign_2(_comparator_2, _equalsSign_2);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return [];
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSignEqualsSign_2(
            _comparator_2,
            _equalsSignEqualsSign_2,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _IdentitySet_0();
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_comparator_2, "comparatorToSetOrList");
        }, []),
      ),
    ]);
  }, ["comparator/2"]),
  "{ :comparator/2 |\n\t\t[\n\t\t\t{ comparator/2 == = } -> { [] },\n\t\t\t{ comparator/2 == == } -> { IdentitySet() },\n\t\t\t{ true } -> {\n\t\t\t\tcomparator/2.error('comparatorToSetOrList')\n\t\t\t}\n\t\t].which\n\t}",
);
