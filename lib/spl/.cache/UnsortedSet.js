sl.addType(
  false,
  "UnsortedSet",
  "UnsortedSet",
  [
    "@Object",
    "@New",
    "@Store",
    "@Equal",
    "@Do",
    "@Collection",
    "@Add",
    "@Remove",
    "@Unordered",
    "@Set",
  ],
  ["collection", "comparator"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "UnsortedSet",
);

sl.copyTraitMethodsToType(
  "@New",
  "UnsortedSet",
);

sl.copyTraitMethodsToType(
  "@Store",
  "UnsortedSet",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "UnsortedSet",
);

sl.copyTraitMethodsToType(
  "@Do",
  "UnsortedSet",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "UnsortedSet",
);

sl.copyTraitMethodsToType(
  "@Add",
  "UnsortedSet",
);

sl.copyTraitMethodsToType(
  "@Remove",
  "UnsortedSet",
);

sl.copyTraitMethodsToType(
  "@Unordered",
  "UnsortedSet",
);

sl.copyTraitMethodsToType(
  "@Set",
  "UnsortedSet",
);

sl.addMethodToExistingType(
  "UnsortedSet",
  "UnsortedSet",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_collection_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.collection.copy\n\t}",
);

sl.addMethodToExistingType(
  "UnsortedSet",
  "UnsortedSet",
  "unsortedSetToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_collection_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.collection.copy\n\t}",
);

sl.addMethodToExistingType(
  "UnsortedSet",
  "UnsortedSet",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _do_2(_collection_1(_self), _aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.collection.do(aBlock/1)\n\t}",
);

sl.addMethodToExistingType(
  "UnsortedSet",
  "UnsortedSet",
  "includeInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _addIfNotPresentByInPlace_3(
      _collection_1(_self),
      _anObject,
      _comparator_1(_self),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.collection\n\t\t.addIfNotPresentBy!(\n\t\t\tanObject,\n\t\t\tself.comparator\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "UnsortedSet",
  "UnsortedSet",
  "includes",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _includesBy_3(_collection_1(_self), _anObject, _comparator_1(_self));
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.collection.includesBy(anObject, self.comparator)\n\t}",
);

sl.addMethodToExistingType(
  "UnsortedSet",
  "UnsortedSet",
  "removeAllInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _removeAllInPlace_1(_collection_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.collection.removeAll!\n\t}",
);

sl.addMethodToExistingType(
  "UnsortedSet",
  "UnsortedSet",
  "removeIfAbsentInPlace",
  ["self", "anObject", "aBlock/0"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _anObject, _aBlock_0",
    ); /* Statements */
    let _f_2 = _comparator_1(_self);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _detectIndexIfFoundIfNone_4(
      _collection_1(_self),
      sl.annotateFunction(function (_item) {
        /* Statements */
        return _f_2(_item, _anObject);
      }, ["item"]),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _removeAtInPlace_2(_collection_1(_self), _index);
      }, ["index"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_0();
      }, []),
    );
  }, ["self", "anObject", "aBlock/0"]),
  "{ :self :anObject :aBlock/0 |\n\t\tlet f/2 = self.comparator;\n\t\tself.collection.detectIndexIfFoundIfNone { :item |\n\t\t\tf(item, anObject)\n\t\t} { :index |\n\t\t\tself.collection.removeAt!(index)\n\t\t} {\n\t\t\taBlock()\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "UnsortedSet",
  "UnsortedSet",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_collection_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.collection.size\n\t}",
);

sl.addMethodToExistingType(
  "UnsortedSet",
  "UnsortedSet",
  "species",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _emptySpecies_1(_UnsortedSet_0);
  }, ["unused"]),
  "{ :unused |\n\t\tUnsortedSet/0.emptySpecies\n\t}",
);

sl.addMethodToExistingType(
  "UnsortedSet",
  "UnsortedSet",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringAsInitializeSlotsOmitting_2(_self, ["comparator"]);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringAsInitializeSlotsOmitting(['comparator'])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "UnsortedSet",
  "UnsortedSet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _UnsortedSet_0();
    _includeAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = UnsortedSet();\n\t\tanswer.includeAll!(self);\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "UnsortedSet",
  "UnsortedSet",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeSlots_3(_newUnsortedSet_0(), [], _equalsSign_2);
  }, []),
  "{\n\t\tnewUnsortedSet().initializeSlots([], =)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "UnsortedSet",
  "union",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _unionBy_2(_self, _equalsSign_2);
  }, ["self"]),
  "{ :self |\n\t\tself.unionBy(=)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "UnsortedSet",
  "union",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _unionBy_2([_self, _aCollection], _equalsSign_2);
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\t[self, aCollection].unionBy(=)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "UnsortedSet",
  "unionBy",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    let _set = _UnsortedSet_0();
    _comparatorMutateInPlace_2(_set, _aBlock_2);
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includeAllInPlace_2(_set, _each);
      }, ["each"]),
    );
    return _List_1(_set);
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tlet set = UnsortedSet();\n\t\tset.comparator := aBlock/2;\n\t\tself.do { :each |\n\t\t\tset.includeAll!(each)\n\t\t};\n\t\tset.List\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "UnsortedSet",
  "unionBy",
  ["self", "aCollection", "aBlock/2"],
  sl.annotateFunction(function (_self, _aCollection, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aCollection, _aBlock_2",
    ); /* Statements */
    return _unionBy_2([_self, _aCollection], _aBlock_2);
  }, ["self", "aCollection", "aBlock/2"]),
  "{ :self :aCollection :aBlock/2 |\n\t\t[self, aCollection].unionBy(aBlock/2)\n\t}",
);
