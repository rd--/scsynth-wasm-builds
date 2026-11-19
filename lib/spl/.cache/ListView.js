sl.addType(
  false,
  "ListView",
  "ListView",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Sequence",
  ],
  ["collection", "startIndex", "endIndex", "referenceIndex"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "ListView",
);

sl.copyTraitMethodsToType(
  "@New",
  "ListView",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "ListView",
);

sl.copyTraitMethodsToType(
  "@Store",
  "ListView",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "ListView",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "ListView",
);

sl.copyTraitMethodsToType(
  "@Do",
  "ListView",
);

sl.copyTraitMethodsToType(
  "@At",
  "ListView",
);

sl.copyTraitMethodsToType(
  "@Indices",
  "ListView",
);

sl.copyTraitMethodsToType(
  "@Put",
  "ListView",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "ListView",
);

sl.copyTraitMethodsToType(
  "@Sequence",
  "ListView",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(
      _copyFromTo_3(
        _collection_1(_self),
        _startIndex_1(_self),
        _endIndex_1(_self),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tself\n\t\t.collection\n\t\t.copyFromTo(self.startIndex, self.endIndex)\n\t\t.List\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "listViewToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(
      _copyFromTo_3(
        _collection_1(_self),
        _startIndex_1(_self),
        _endIndex_1(_self),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tself\n\t\t.collection\n\t\t.copyFromTo(self.startIndex, self.endIndex)\n\t\t.List\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "ListView",
  ["self", "startIndex", "endIndex", "referenceIndex"],
  sl.annotateFunction(
    function (_self, _startIndex, _endIndex, _referenceIndex) {
      /* Statements */
      return _ListView_4(
        _collection_1(_self),
        _hyphenMinus_2(_plusSign_2(_startIndex_1(_self), _startIndex), 1n),
        _hyphenMinus_2(_plusSign_2(_startIndex_1(_self), _endIndex), 1n),
        _referenceIndex,
      );
    },
    ["self", "startIndex", "endIndex", "referenceIndex"],
  ),
  "{ :self :startIndex :endIndex :referenceIndex |\n\t\tListView(\n\t\t\tself.collection,\n\t\t\tself.startIndex + startIndex - 1,\n\t\t\tself.startIndex + endIndex - 1,\n\t\t\treferenceIndex\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "listViewToListView",
  ["self", "startIndex", "endIndex", "referenceIndex"],
  sl.annotateFunction(
    function (_self, _startIndex, _endIndex, _referenceIndex) {
      /* Statements */
      return _ListView_4(
        _collection_1(_self),
        _hyphenMinus_2(_plusSign_2(_startIndex_1(_self), _startIndex), 1n),
        _hyphenMinus_2(_plusSign_2(_startIndex_1(_self), _endIndex), 1n),
        _referenceIndex,
      );
    },
    ["self", "startIndex", "endIndex", "referenceIndex"],
  ),
  "{ :self :startIndex :endIndex :referenceIndex |\n\t\tListView(\n\t\t\tself.collection,\n\t\t\tself.startIndex + startIndex - 1,\n\t\t\tself.startIndex + endIndex - 1,\n\t\t\treferenceIndex\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "atIfAbsent",
  ["self", "index", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _index, _ifAbsent_0",
    ); /* Statements */
    return _if_3(
      _includesIndex_2(_self, _index),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(
          _collection_1(_self),
          _hyphenMinus_2(
            _plusSign_2(_index, _startIndex_1(_self)),
            _referenceIndex_1(_self),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifAbsent_0();
      }, []),
    );
  }, ["self", "index", "ifAbsent/0"]),
  "{ :self :index :ifAbsent/0 |\n\t\tself.includesIndex(index).if {\n\t\t\tself.collection[index + self.startIndex - self.referenceIndex]\n\t\t} {\n\t\t\tifAbsent()\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "copyFromTo",
  ["self", "from", "to"],
  sl.annotateFunction(function (_self, _from, _to) {
    /* Statements */
    return _ListView_4(_self, _from, _to, _referenceIndex_1(_self));
  }, ["self", "from", "to"]),
  "{ :self :from :to |\n\t\tListView(self, from, to, self.referenceIndex)\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _items = _collection_1(_self);
    return _toDo_3(
      _startIndex_1(_self),
      _endIndex_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _aBlock_1(_at_2(_items, _index));
      }, ["index"]),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet items = self.collection;\n\t\tself.startIndex.toDo(self.endIndex) { :index |\n\t\t\taBlock(items[index])\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "includesIndex",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    let _a = _referenceIndex_1(_self);
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_index, _a),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(
          _index,
          _hyphenMinus_2(_plusSign_2(_a, _size_1(_self)), 1n),
        );
      }, []),
    );
  }, ["self", "index"]),
  "{ :self :index |\n\t\tlet a = self.referenceIndex;\n\t\tindex >= a & {\n\t\t\tindex <= (a + self.size - 1)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "indexOf",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _indexOfIfAbsent_3(
      _self,
      _anObject,
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_referenceIndex_1(_self), 1n);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.indexOfIfAbsent(anObject) {\n\t\t\tself.referenceIndex - 1L\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "indexOfIfAbsent",
  ["self", "anObject", "aBlock/0"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _anObject, _aBlock_0",
    ); /* Statements */
    return _detectIfNone_3(
      _indices_1(_self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _equalsSign_2(_at_2(_self, _i), _anObject);
      }, ["i"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_0();
      }, []),
    );
  }, ["self", "anObject", "aBlock/0"]),
  "{ :self :anObject :aBlock/0 |\n\t\tself.indices.detectIfNone { :i |\n\t\t\tself.at(i) = anObject\n\t\t} {\n\t\t\taBlock()\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "indices",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _i = _referenceIndex_1(_self);
    return _to_2(_i, _hyphenMinus_2(_plusSign_2(_i, _size_1(_self)), 1n));
  }, ["self"]),
  "{ :self |\n\t\tlet i = self.referenceIndex;\n\t\ti.to(i + self.size - 1)\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "postCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collectionMutateInPlace_2(_self, _copy_1(_collection_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.collection := self.collection.copy\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "putInPlace",
  ["self", "index", "value"],
  sl.annotateFunction(function (_self, _index, _value) {
    /* Statements */
    return _if_3(
      _includesIndex_2(_self, _index),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(
          _collection_1(_self),
          _hyphenMinus_2(
            _plusSign_2(_index, _startIndex_1(_self)),
            _referenceIndex_1(_self),
          ),
          _value,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "put!: invalid index", [_index]);
      }, []),
    );
  }, ["self", "index", "value"]),
  "{ :self :index :value |\n\t\tself.includesIndex(index).if {\n\t\t\tself.collection[index + self.startIndex - self.referenceIndex] := value\n\t\t} {\n\t\t\tself.error('put!: invalid index', [index])\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _hyphenMinus_2(_endIndex_1(_self), _startIndex_1(_self)),
      1n,
    );
  }, ["self"]),
  "{ :self |\n\t\tself.endIndex - self.startIndex + 1\n\t}",
);

sl.addMethodToExistingType(
  "ListView",
  "ListView",
  "species",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _nilList_1;
  }, ["unused"]),
  "{ :unused |\n\t\tnilList/1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ListView",
  "ListView",
  ["self", "startIndex", "endIndex", "referenceIndex"],
  sl.annotateFunction(
    function (_self, _startIndex, _endIndex, _referenceIndex) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _greaterThanSignEqualsSign_2(_startIndex, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _greaterThanSignEqualsSign_2(
                _plusSign_2(_endIndex, 1n),
                _startIndex,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _greaterThanSignEqualsSign_2(_size_1(_self), _endIndex);
              }, []),
            );
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _initializeSlots_5(
            _newListView_0(),
            _self,
            _startIndex,
            _endIndex,
            _referenceIndex,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_self, "ListView: invalid indices");
        }, []),
      );
    },
    ["self", "startIndex", "endIndex", "referenceIndex"],
  ),
  "{ :self :startIndex :endIndex :referenceIndex |\n\t\t(\n\t\t\tstartIndex >= 1 & {\n\t\t\t\tendIndex + 1 >= startIndex & {\n\t\t\t\t\tself.size >= endIndex\n\t\t\t\t}\n\t\t\t}\n\t\t).if {\n\t\t\tnewListView().initializeSlots(self, startIndex, endIndex, referenceIndex)\n\t\t} {\n\t\t\tself.error('ListView: invalid indices')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ListView",
  "ListView",
  ["self", "startIndex", "endIndex"],
  sl.annotateFunction(function (_self, _startIndex, _endIndex) {
    /* Statements */
    return _ListView_4(_self, _startIndex, _endIndex, 1n);
  }, ["self", "startIndex", "endIndex"]),
  "{ :self :startIndex :endIndex |\n\t\tListView(self, startIndex, endIndex, 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ListView",
  "ListView",
  "ListView",
  ["self", "startIndex", "endIndex"],
  sl.annotateFunction(function (_self, _startIndex, _endIndex) {
    /* Statements */
    return _ListView_4(_self, _startIndex, _endIndex, 1n);
  }, ["self", "startIndex", "endIndex"]),
  "{ :self :startIndex :endIndex |\n\t\tListView(self, startIndex, endIndex, 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ListView",
  "ListView",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ListView_3(_self, 1n, _size_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tListView(self, 1, self.size)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ListView",
  "ListView",
  "ListView",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ListView_3(_self, 1n, _size_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tListView(self, 1, self.size)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ListView",
  "zeroIndexedListView",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ListView_4(_self, 1n, _size_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tListView(self, 1, self.size, 0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ListView",
  "ListView",
  "zeroIndexedListView",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ListView_4(_self, 1n, _size_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tListView(self, 1, self.size, 0)\n\t}",
);
