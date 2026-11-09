sl.addType(
  false,
  "Heap",
  "Heap",
  ["@Object", "@Copy", "@Store", "@Equal", "@Do", "@At", "@Add", "@Remove"],
  ["array", "sortBlock", "indexUpdateBlock"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Heap",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Heap",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Heap",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Heap",
);

sl.copyTraitMethodsToType(
  "@Do",
  "Heap",
);

sl.copyTraitMethodsToType(
  "@At",
  "Heap",
);

sl.copyTraitMethodsToType(
  "@Add",
  "Heap",
);

sl.copyTraitMethodsToType(
  "@Remove",
  "Heap",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "addInPlace",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    _addInPlace_2(_array_1(_self), _anObject);
    _indexUpdate_3(_self, _anObject, _size_1(_self));
    _upHeap_2(_self, _size_1(_self));
    return _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.array.add!(anObject);\n\t\tself.indexUpdate(anObject, self.size);\n\t\tself.upHeap(self.size);\n\t\tanObject\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "at",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atIfAbsent_3(
      _self,
      _index,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "at: invalid index");
      }, []),
    );
  }, ["self", "index"]),
  "{ :self :index |\n\t\tself.atIfAbsent(index) {\n\t\t\tself.error('at: invalid index')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "atIfAbsent",
  ["self", "index", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _index, _ifAbsent_0",
    ); /* Statements */
    return _if_3(
      _greaterThanSign_2(_index, _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifAbsent_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_array_1(_self), _index);
      }, []),
    );
  }, ["self", "index", "ifAbsent/0"]),
  "{ :self :index :ifAbsent/0 |\n\t\t(index > self.size).if {\n\t\t\tifAbsent()\n\t\t} {\n\t\t\tself.array.at(index)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "capacity",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.size\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "compareItems",
  ["self", "anItem", "anotherItem"],
  sl.annotateFunction(function (_self, _anItem, _anotherItem) {
    /* Statements */
    let _sortBlock_2 = _ifNil_2(
      _sortBlock_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _precedes_2;
      }, []),
    );
    sl.splArityCheck(_sortBlock_2, 2, "Initializer: _sortBlock_2");
    return _sortBlock_2(_anItem, _anotherItem);
  }, ["self", "anItem", "anotherItem"]),
  "{ :self :anItem :anotherItem |\n\t\tlet sortBlock/2 = self.sortBlock.ifNil {\n\t\t\tprecedes/2\n\t\t};\n\t\tsortBlock(anItem, anotherItem)\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _do_2(_array_1(_self), _aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.array.do(aBlock/1)\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "downHeap",
  ["self", "anIndex"],
  sl.annotateFunction(function (_self, _anIndex) {
    /* Statements */
    let _array = _array_1(_self);
    let _size = _size_1(_array);
    let _value = _at_2(_array, _anIndex);
    let _index = _anIndex;
    let _childIndex = null;
    let _childValue = null;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _greaterThanSignEqualsSign_2(
            _childIndex = _asterisk_2(2, _index),
            _size,
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _childValue = _at_2(_array, _childIndex);
            _ifTrue_2(
              _compareItems_3(
                _self,
                _at_2(_array, _plusSign_2(_childIndex, 1)),
                _childValue,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _childIndex = _plusSign_2(_childIndex, 1);
                return _childValue = _at_2(_array, _childIndex);
              }, []),
            );
            return _compareItems_3(_self, _value, _childValue);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_array, _index, _childValue);
        _indexUpdate_3(_self, _childValue, _index);
        return _index = _childIndex;
      }, []),
    );
    _ifTrue_2(
      _equalsSign_2(_childIndex, _size),
      sl.annotateFunction(function () {
        /* Statements */
        _childValue = _at_2(_array, _childIndex);
        return _ifFalse_2(
          _compareItems_3(_self, _value, _childValue),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_array, _index, _childValue);
            _indexUpdate_3(_self, _childValue, _index);
            return _index = _childIndex;
          }, []),
        );
      }, []),
    );
    _putInPlace_3(_array, _index, _value);
    return _indexUpdate_3(_self, _value, _index);
  }, ["self", "anIndex"]),
  "{ :self :anIndex |\n\t\tlet array = self.array;\n\t\tlet size = array.size;\n\t\tlet value = array[anIndex];\n\t\tlet index = anIndex;\n\t\tlet childIndex = nil;\n\t\tlet childValue = nil;\n\t\t{\n\t\t\t(childIndex := (2 * index)) >= size | {\n\t\t\t\tchildValue := array[childIndex];\n\t\t\t\tself.compareItems(array[childIndex + 1], childValue).ifTrue {\n\t\t\t\t\tchildIndex := childIndex + 1;\n\t\t\t\t\tchildValue := array[childIndex]\n\t\t\t\t};\n\t\t\t\tself.compareItems(value, childValue)\n\t\t\t}\n\t\t}.whileFalse {\n\t\t\tarray[index] := childValue;\n\t\t\tself.indexUpdate(childValue, index);\n\t\t\tindex := childIndex\n\t\t};\n\t\t(childIndex = size).ifTrue {\n\t\t\tchildValue := array[childIndex];\n\t\t\tself.compareItems(value, childValue).ifFalse {\n\t\t\t\tarray[index] := childValue;\n\t\t\t\tself.indexUpdate(childValue, index);\n\t\t\t\tindex := childIndex\n\t\t\t}\n\t\t};\n\t\tarray[index] := value;\n\t\tself.indexUpdate(value, index)\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "first",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_array_1(_self), 1);
  }, ["self"]),
  "{ :self |\n\t\tself.array[1]\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "indexUpdate",
  ["self", "anObject", "anIndex"],
  sl.annotateFunction(function (_self, _anObject, _anIndex) {
    /* Statements */
    return _ifNotNil_2(
      _indexUpdateBlock_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _f_2 = _indexUpdateBlock_1(_self);
        sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
        return _f_2(_anObject, _anIndex);
      }, []),
    );
  }, ["self", "anObject", "anIndex"]),
  "{ :self :anObject :anIndex |\n\t\tself.indexUpdateBlock.ifNotNil {\n\t\t\tlet f/2 = self.indexUpdateBlock;\n\t\t\tf(anObject, anIndex)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "isEmpty",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_size_1(_self), 0);
  }, ["self"]),
  "{ :self |\n\t\tself.size = 0\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "isEqualBy",
  ["self", "anObject", "aBlock/2"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anObject, _aBlock_2",
    ); /* Statements */
    return _verticalLine_2(
      _equalsSignEqualsSign_2(_self, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isHeap_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _equalsSign_2(_size_1(_anObject), _size_1(_self)),
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _equalsSignEqualsSign_2(
                    _sortBlock_1(_anObject),
                    _sortBlock_1(_self),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _isEqualBy_3(
                      _sort_2(_array_1(_self), _sortBlock_1(_self)),
                      _sort_2(_array_1(_anObject), _sortBlock_1(_self)),
                      _aBlock_2,
                    );
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aBlock/2"]),
  "{ :self :anObject :aBlock/2 |\n\t\tself == anObject | {\n\t\t\tanObject.isHeap & {\n\t\t\t\tanObject.size = self.size & {\n\t\t\t\t\tanObject.sortBlock == self.sortBlock & {\n\t\t\t\t\t\tself.array.sort(self.sortBlock).isEqualBy(\n\t\t\t\t\t\t\tanObject.array.sort(self.sortBlock),\n\t\t\t\t\t\t\taBlock/2\n\t\t\t\t\t\t)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "isValid",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _array = _array_1(_self);
    let _size = _size_1(_array);
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      _toDo_3(
        1,
        _solidusSolidus_2(_size, 2),
        sl.annotateFunction(function (_index) {
          /* Statements */
          let _childIndex = _asterisk_2(2, _index);
          _ifFalse_2(
            _compareItems_3(
              _self,
              _at_2(_array, _index),
              _at_2(_array, _childIndex),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(false);
            }, []),
          );
          return _ifTrue_2(
            _lessThanSign_2(_childIndex, _size),
            sl.annotateFunction(function () {
              /* Statements */
              _childIndex = _plusSign_2(_childIndex, 1);
              return _ifFalse_2(
                _compareItems_3(
                  _self,
                  _at_2(_array, _index),
                  _at_2(_array, _childIndex),
                ),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(false);
                }, []),
              );
            }, []),
          );
        }, ["index"]),
      );
      return true;
    }, ["return/1"]));
  }, ["self"]),
  "{ :self |\n\t\tlet array = self.array;\n\t\tlet size = array.size;\n\t\twithReturn { :return/1 |\n\t\t\t1.toDo(size // 2) { :index |\n\t\t\t\tlet childIndex = 2 * index;\n\t\t\t\tself.compareItems(array[index], array[childIndex]).ifFalse {\n\t\t\t\t\tfalse.return\n\t\t\t\t};\n\t\t\t\t(childIndex < size).ifTrue {\n\t\t\t\t\tchildIndex := childIndex + 1;\n\t\t\t\t\tself.compareItems(array[index], array[childIndex]).ifFalse {\n\t\t\t\t\t\tfalse.return\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\ttrue\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "postCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arrayMutateInPlace_2(_self, _copy_1(_array_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.array := self.array.copy\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "removeAllInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _removeAllInPlace_1(_array_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.array.removeAll!\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "removeAtInPlace",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_index, _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _errorInvalidIndex_3(_self, "removeAt!", _index);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedRemoveAt_2(_self, _index);
      }, []),
    );
  }, ["self", "index"]),
  "{ :self :index |\n\t\t(index > self.size).if {\n\t\t\tself.errorInvalidIndex('removeAt!', index)\n\t\t} {\n\t\t\tself.uncheckedRemoveAt(index)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "removeFirstInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _removeAtInPlace_2(_self, 1);
  }, ["self"]),
  "{ :self |\n\t\tself.removeAt!(1)\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "removeIfAbsentInPlace",
  ["self", "oldObject", "aBlock/0"],
  sl.annotateFunction(function (_self, _oldObject, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _oldObject, _aBlock_0",
    ); /* Statements */
    let _array = _array_1(_self);
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      _toDo_3(
        1,
        _size_1(_self),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _ifTrue_2(
            _equalsSign_2(_at_2(_array, _i), _oldObject),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_uncheckedRemoveAt_2(_self, _i));
            }, []),
          );
        }, ["i"]),
      );
      return _aBlock_0();
    }, ["return/1"]));
  }, ["self", "oldObject", "aBlock/0"]),
  "{ :self :oldObject :aBlock/0 |\n\t\tlet array = self.array;\n\t\twithReturn { :return/1 |\n\t\t\t1.toDo(self.size) { :i |\n\t\t\t\t(array[i] = oldObject).ifTrue {\n\t\t\t\t\tself.uncheckedRemoveAt(i).return\n\t\t\t\t}\n\t\t\t};\n\t\t\taBlock()\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_array_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.array.size\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "uncheckedRemoveAt",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    let _removed = _at_2(_array_1(_self), _index);
    _if_3(
      _equalsSign_2(_index, _size_1(_array_1(_self))),
      sl.annotateFunction(function () {
        /* Statements */
        return _removeLastInPlace_1(_array_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_array_1(_self), _index, _last_1(_array_1(_self)));
        _removeLastInPlace_1(_array_1(_self));
        return _if_3(
          _lessThanSignEqualsSign_2(_asterisk_2(2, _index), _size_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _downHeap_2(_self, _index);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _upHeap_2(_self, _index);
          }, []),
        );
      }, []),
    );
    return _removed;
  }, ["self", "index"]),
  "{ :self :index |\n\t\tlet removed = self.array.at(index);\n\t\t(index = self.array.size).if {\n\t\t\tself.array.removeLast!\n\t\t} {\n\t\t\tself.array[index] := self.array.last;\n\t\t\tself.array.removeLast!;\n\t\t\t(2 * index <= self.size).if {\n\t\t\t\tself.downHeap(index)\n\t\t\t} {\n\t\t\t\tself.upHeap(index)\n\t\t\t}\n\t\t};\n\t\tremoved\n\t}",
);

sl.addMethodToExistingType(
  "Heap",
  "Heap",
  "upHeap",
  ["self", "anIndex"],
  sl.annotateFunction(function (_self, _anIndex) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_anIndex, 1),
      sl.annotateFunction(function () {
        /* Statements */
        _indexUpdate_3(_self, _at_2(_array_1(_self), 1), 1);
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _index = null;
        let _parentValue = null;
        let _parentIndex = null;
        let _value = null;
        _value = _at_2(_array_1(_self), _index = _anIndex);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _greaterThanSign_2(_index, 1),
              sl.annotateFunction(function () {
                /* Statements */
                _parentIndex = _bitShiftRight_2(_index, 1);
                _parentValue = _at_2(_array_1(_self), _parentIndex);
                return _compareItems_3(_self, _value, _parentValue);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_array_1(_self), _index, _parentValue);
            _indexUpdate_3(_self, _parentValue, _index);
            return _index = _parentIndex;
          }, []),
        );
        _putInPlace_3(_array_1(_self), _index, _value);
        return _indexUpdate_3(_self, _value, _index);
      }, []),
    );
  }, ["self", "anIndex"]),
  "{ :self :anIndex |\n\t\t(anIndex = 1).if {\n\t\t\tself.indexUpdate(self.array[1], 1);\n\t\t\tself\n\t\t} {\n\t\t\tlet index = nil;\n\t\t\tlet parentValue = nil;\n\t\t\tlet parentIndex = nil;\n\t\t\tlet value = nil;\n\t\t\tvalue := self.array[index := anIndex];\n\t\t\t{\n\t\t\t\tindex > 1 & {\n\t\t\t\t\tparentIndex := index.bitShiftRight(1);\n\t\t\t\t\tparentValue := self.array[parentIndex];\n\t\t\t\t\tself.compareItems(value, parentValue)\n\t\t\t\t}\n\t\t\t}.whileTrue {\n\t\t\t\tself.array[index] := parentValue;\n\t\t\t\tself.indexUpdate(parentValue, index);\n\t\t\t\tindex := parentIndex\n\t\t\t};\n\t\t\tself.array[index] := value;\n\t\t\tself.indexUpdate(value, index)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "Heap",
  "Heap",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _Heap_1([]);
  }, []),
  "{\n\t\tHeap([])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Heap",
  "Heap",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    let _answer = _initializeSlots_4(_newHeap_0(), [], _aBlock_2, null);
    _addAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tlet answer = newHeap().initializeSlots([], aBlock/2, nil);\n\t\tanswer.addAll!(self);\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Heap",
  "Heap",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    let _answer = _initializeSlots_4(_newHeap_0(), [], _aBlock_2, null);
    _addAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tlet answer = newHeap().initializeSlots([], aBlock/2, nil);\n\t\tanswer.addAll!(self);\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Heap",
  "Heap",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Heap_2(_self, _precedes_2);
  }, ["self"]),
  "{ :self |\n\t\tHeap(self, precedes/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Heap",
  "Heap",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Heap_2(_self, _precedes_2);
  }, ["self"]),
  "{ :self |\n\t\tHeap(self, precedes/2)\n\t}",
);
