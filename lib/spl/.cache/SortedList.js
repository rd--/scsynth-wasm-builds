sl.addType(
  false,
  "SortedList",
  "SortedList",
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
    "@Collection",
    "@Add",
    "@Remove",
    "@Sequence",
  ],
  ["collection", "sortBlock"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "SortedList",
);

sl.copyTraitMethodsToType(
  "@New",
  "SortedList",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "SortedList",
);

sl.copyTraitMethodsToType(
  "@Store",
  "SortedList",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "SortedList",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "SortedList",
);

sl.copyTraitMethodsToType(
  "@Do",
  "SortedList",
);

sl.copyTraitMethodsToType(
  "@At",
  "SortedList",
);

sl.copyTraitMethodsToType(
  "@Indices",
  "SortedList",
);

sl.copyTraitMethodsToType(
  "@Collection",
  "SortedList",
);

sl.copyTraitMethodsToType(
  "@Add",
  "SortedList",
);

sl.copyTraitMethodsToType(
  "@Remove",
  "SortedList",
);

sl.copyTraitMethodsToType(
  "@Sequence",
  "SortedList",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_collection_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.collection.copy\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "sortedListToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_collection_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.collection.copy\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "addInPlace",
  ["self", "item"],
  sl.annotateFunction(function (_self, _item) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_collection_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_collection_1(_self), _item);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _nextIndex = _indexForInserting_2(_self, _item);
        return _insertAtInPlace_3(_collection_1(_self), _item, _nextIndex);
      }, []),
    );
  }, ["self", "item"]),
  "{ :self :item |\n\t\tself.collection.isEmpty.if {\n\t\t\tself.collection.add!(item)\n\t\t} {\n\t\t\tlet nextIndex = self.indexForInserting(item);\n\t\t\tself.collection.insertAt!(item, nextIndex)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "addAllInPlace",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    _if_3(
      _greaterThanSign_2(
        _size_1(_aCollection),
        _solidusSolidus_2(_size_1(_collection_1(_self)), 3n),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        _addAllInPlace_2(_collection_1(_self), _aCollection);
        return _sortByInPlace_2(_collection_1(_self), _sortBlock_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _do_2(
          _aCollection,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _addInPlace_2(_self, _each);
          }, ["each"]),
        );
      }, []),
    );
    return _aCollection;
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\t(aCollection.size > (self.collection.size // 3)).if {\n\t\t\tself.collection.addAll!(aCollection);\n\t\t\tself.collection.sortBy!(self.sortBlock)\n\t\t} {\n\t\t\taCollection.do { :each |\n\t\t\t\tself.add!(each)\n\t\t\t}\n\t\t};\n\t\taCollection\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "atIfAbsent",
  ["self", "index", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _index, _ifAbsent_0",
    ); /* Statements */
    return _atIfAbsent_3(_collection_1(_self), _index, _ifAbsent_0);
  }, ["self", "index", "ifAbsent/0"]),
  "{ :self :index :ifAbsent/0 |\n\t\tself.collection.atIfAbsent(index, ifAbsent/0)\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "collect",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _SortedList_2(
      _collect_2(_collection_1(_self), _aBlock_1),
      _sortBlock_1(_self),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself\n\t\t.collection\n\t\t.collect(aBlock/1)\n\t\t.SortedList(self.sortBlock)\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "concatenation",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    let _answer = _copy_1(_self);
    _addAllInPlace_2(_answer, _aCollection);
    return _answer;
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\tlet answer = self.copy;\n\t\tanswer.addAll!(aCollection);\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "plusSignPlusSign",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    let _answer = _copy_1(_self);
    _addAllInPlace_2(_answer, _aCollection);
    return _answer;
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\tlet answer = self.copy;\n\t\tanswer.addAll!(aCollection);\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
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
  "SortedList",
  "SortedList",
  "indexForInserting",
  ["self", "newObject"],
  sl.annotateFunction(function (_self, _newObject) {
    /* Statements */
    let _low = 1n;
    let _high = _size_1(_collection_1(_self));
    let _sortBlock_2 = _sortBlock_1(_self);
    sl.splArityCheck(_sortBlock_2, 2, "Initializer: _sortBlock_2");
    let _f_2 = sl.annotateFunction(function (_a, _b) {
      /* Statements */
      return _verticalLine_2(
        _equalsSign_2(_a, _b),
        sl.annotateFunction(function () {
          /* Statements */
          return _sortBlock_2(_a, _b);
        }, []),
      );
    }, ["a", "b"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    let _index = null;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _index = _solidusSolidus_2(_plusSign_2(_high, _low), 2n);
        return _f_2(_low, _high);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _existingObject = _at_2(_collection_1(_self), _index);
        return _if_3(
          _f_2(_existingObject, _newObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _low = _plusSign_2(_index, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _high = _hyphenMinus_2(_index, 1n);
          }, []),
        );
      }, []),
    );
    return _low;
  }, ["self", "newObject"]),
  "{ :self :newObject |\n\t\tlet low = 1;\n\t\tlet high = self.collection.size;\n\t\tlet sortBlock/2 = self.sortBlock;\n\t\tlet f = { :a :b |\n\t\t\ta = b | {\n\t\t\t\tsortBlock(a, b)\n\t\t\t}\n\t\t};\n\t\tlet index = nil;\n\t\t{\n\t\t\tindex := high + low // 2;\n\t\t\tf(low, high)\n\t\t}.whileTrue {\n\t\t\tlet existingObject = self.collection[index];\n\t\t\tf(existingObject, newObject).if {\n\t\t\t\tlow := index + 1\n\t\t\t} {\n\t\t\t\thigh := index - 1\n\t\t\t}\n\t\t};\n\t\tlow\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "indexOf",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    let _i = _indexForInserting_2(_self, _anObject);
    return _if_3(
      _ampersand_2(
        _greaterThanSignEqualsSign_2(_i, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_at_2(_self, _hyphenMinus_2(_i, 1n)), _anObject);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_i, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tlet i = self.indexForInserting(anObject);\n\t\t(\n\t\t\ti >= 2L & {\n\t\t\t\tself[i - 1] = anObject\n\t\t\t}\n\t\t).if {\n\t\t\ti - 1L\n\t\t} {\n\t\t\t0L\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "median",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    return _if_3(
      _isOdd_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_self, _plusSign_2(_solidusSolidus_2(_n, 2n), 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = _solidusSolidus_2(_n, 2n);
        return _solidus_2(
          _plusSign_2(_at_2(_self, _i), _at_2(_self, _plusSign_2(_i, 1n))),
          2n,
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.size;\n\t\tn.isOdd.if {\n\t\t\tself[n // 2 + 1]\n\t\t} {\n\t\t\tlet i = n // 2;\n\t\t\t(self[i] + self[i + 1]) / 2\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "occurrencesOf",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    let _i = _indexOf_2(_self, _anObject);
    return _if_3(
      _equalsSign_2(_i, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _j = _i;
        let _c = _collection_1(_self);
        _whileTrue_1(sl.annotateFunction(function () {
          /* Statements */
          _j = _hyphenMinus_2(_j, 1n);
          return _ampersand_2(
            _greaterThanSign_2(_j, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_at_2(_c, _j), _anObject);
            }, []),
          );
        }, []));
        return _hyphenMinus_2(_i, _j);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tlet i = self.indexOf(anObject);\n\t\t(i = 0L).if {\n\t\t\t0L\n\t\t} {\n\t\t\tlet j = i;\n\t\t\tlet c = self.collection;\n\t\t\t{\n\t\t\t\tj := j - 1L;\n\t\t\t\tj > 0 & {\n\t\t\t\t\tc[j] = anObject\n\t\t\t\t}\n\t\t\t}.whileTrue;\n\t\t\ti - j\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "quantile",
  ["self", "p", "o"],
  sl.annotateFunction(function (_self, _p, _o) {
    /* Statements */
    return _if_3(
      _isCollection_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _p,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _quantile_3(_self, _each, _o);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _y = _self;
        let _n = _size_1(_y);
        return _if_3(
          _equalsSign_2(_p, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _at_2(_y, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_p, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _at_2(_y, _n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let __SplVar1 = _assertIsOfSize_2(_at_2(_o, 1n), 2n);
                let _a = _at_2(__SplVar1, 1n);
                let _b = _at_2(__SplVar1, 2n);
                let __SplVar2 = _assertIsOfSize_2(_at_2(_o, 2n), 2n);
                let _c = _at_2(__SplVar2, 1n);
                let _d = _at_2(__SplVar2, 2n);
                let _r = _plusSign_2(_a, _asterisk_2(_plusSign_2(_n, _b), _p));
                let _f = _fractionalPart_1(_r);
                let _i0 = _max_2(_floor_1(_r), 1n);
                let _i1 = _min_2(_ceiling_1(_r), _n);
                return _plusSign_2(
                  _at_2(_y, _i0),
                  _asterisk_2(
                    _hyphenMinus_2(_at_2(_y, _i1), _at_2(_y, _i0)),
                    _plusSign_2(_c, _asterisk_2(_d, _f)),
                  ),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "p", "o"]),
  "{ :self :p :o |\n\t\tp.isCollection.if {\n\t\t\tp.collect { :each |\n\t\t\t\tself.quantile(each, o)\n\t\t\t}\n\t\t} {\n\t\t\tlet y = self;\n\t\t\tlet n = y.size;\n\t\t\t(p = 0).if {\n\t\t\t\ty[1]\n\t\t\t} {\n\t\t\t\t(p = 1).if {\n\t\t\t\t\ty[n]\n\t\t\t\t} {\n\t\t\t\t\tlet [a, b] = o[1];\n\t\t\t\t\tlet [c, d] = o[2];\n\t\t\t\t\tlet r = a + ((n + b) * p);\n\t\t\t\t\tlet f = r.fractionalPart;\n\t\t\t\t\tlet i0 = r.floor.max(1);\n\t\t\t\t\tlet i1 = r.ceiling.min(n);\n\t\t\t\t\ty[i0] + ((y[i1] - y[i0]) * (c + (d * f)))\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "removeIfAbsentInPlace",
  ["self", "oldObject", "anExceptionBlock/0"],
  sl.annotateFunction(function (_self, _oldObject, _anExceptionBlock_0) {
    sl.splArityCheck(
      _anExceptionBlock_0,
      0,
      "Block definition: _self, _oldObject, _anExceptionBlock_0",
    ); /* Statements */
    let _i = _indexOf_2(_self, _oldObject);
    return _if_3(
      _equalsSign_2(_i, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _anExceptionBlock_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _removeAtInPlace_2(_collection_1(_self), _i);
      }, []),
    );
  }, ["self", "oldObject", "anExceptionBlock/0"]),
  "{ :self :oldObject :anExceptionBlock/0 |\n\t\tlet i = self.indexOf(oldObject);\n\t\t(i = 0).if {\n\t\t\tanExceptionBlock()\n\t\t} {\n\t\t\tself.collection.removeAt!(i)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_collection_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.collection.size\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "species",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _emptySpecies_1(_SortedList_0);
  }, ["unused"]),
  "{ :unused |\n\t\tSortedList/0.emptySpecies\n\t}",
);

sl.addMethodToExistingType(
  "SortedList",
  "SortedList",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSignEqualsSign_2(_sortBlock_1(_self), _precedes_2),
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2("SortedList(%)", [_collection_1(_self)]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2("SortedList(%, %)", [
          _collection_1(_self),
          _name_1(_sortBlock_1(_self)),
        ]);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.sortBlock == precedes/2).if {\n\t\t\t'SortedList(%)'.format([self.collection])\n\t\t} {\n\t\t\t'SortedList(%, %)'.format(\n\t\t\t\t[\n\t\t\t\t\tself.collection,\n\t\t\t\t\tself.sortBlock.name\n\t\t\t\t]\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "SortedList",
  "SortedList",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeSlots_3(_newSortedList_0(), [], _precedes_2);
  }, []),
  "{\n\t\tnewSortedList().initializeSlots([], precedes/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "SortedList",
  "emptySortedList",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeSlots_3(_newSortedList_0(), [], _precedes_2);
  }, []),
  "{\n\t\tnewSortedList().initializeSlots([], precedes/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SortedList",
  "SortedList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SortedList_2(_self, _precedes_2);
  }, ["self"]),
  "{ :self |\n\t\tSortedList(self, precedes/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SortedList",
  "listToSortedList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SortedList_2(_self, _precedes_2);
  }, ["self"]),
  "{ :self |\n\t\tSortedList(self, precedes/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SortedList",
  "SortedList",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _initializeSlots_3(
      _newSortedList_0(),
      _sortByInPlace_2(_copy_1(_self), _sortBlock_2),
      _sortBlock_2,
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tnewSortedList().initializeSlots(\n\t\t\tself.copy.sortBy!(sortBlock/2),\n\t\t\tsortBlock/2\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "SortedList",
  "listToSortedList",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _initializeSlots_3(
      _newSortedList_0(),
      _sortByInPlace_2(_copy_1(_self), _sortBlock_2),
      _sortBlock_2,
    );
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tnewSortedList().initializeSlots(\n\t\t\tself.copy.sortBy!(sortBlock/2),\n\t\t\tsortBlock/2\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "SortedList",
  "SortedList",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _SortedList_2(_items_1(_self), _sortBlock_2);
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tSortedList(self.items, sortBlock/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "SortedList",
  "collectionToSortedList",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _SortedList_2(_items_1(_self), _sortBlock_2);
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tSortedList(self.items, sortBlock/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "SortedList",
  "SortedList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SortedList_1(_items_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tSortedList(self.items)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "SortedList",
  "collectionToSortedList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SortedList_1(_items_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tSortedList(self.items)\n\t}",
);
