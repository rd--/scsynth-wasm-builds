sl.addType(
  false,
  "RunArray",
  "RunArray",
  ["@Object", "@Equal", "@Store", "@At", "@Indices"],
  ["runLengths", "values", "cachedIndex", "cachedRun", "cachedOffset"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "RunArray",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "RunArray",
);

sl.copyTraitMethodsToType(
  "@Store",
  "RunArray",
);

sl.copyTraitMethodsToType(
  "@At",
  "RunArray",
);

sl.copyTraitMethodsToType(
  "@Indices",
  "RunArray",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "IdentitySet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _IdentitySet_1(_values_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tIdentitySet(self.values)\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "runArrayToIdentitySet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _IdentitySet_1(_values_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tIdentitySet(self.values)\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_size_1(_self), null);
    _withIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _putInPlace_3(_answer, _index, _each);
      }, ["each", "index"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = List(self.size, nil);\n\t\tself.withIndexDo { :each :index |\n\t\t\tanswer[index] := each\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "runArrayToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_size_1(_self), null);
    _withIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _putInPlace_3(_answer, _index, _each);
      }, ["each", "index"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = List(self.size, nil);\n\t\tself.withIndexDo { :each :index |\n\t\t\tanswer[index] := each\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "Multiset",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    let _answer = _Multiset_2([], _comparator_2);
    _runLengthsAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_run, _value) {
        /* Statements */
        return _addWithOccurrencesInPlace_3(_answer, _value, _run);
      }, ["run", "value"]),
    );
    return _answer;
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tlet answer = Multiset([], comparator/2);\n\t\tself.runLengthsAndValuesDo { :run :value |\n\t\t\tanswer.addWithOccurrences!(value, run)\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "runArrayToMultiset",
  ["self", "comparator/2"],
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Block definition: _self, _comparator_2",
    ); /* Statements */
    let _answer = _Multiset_2([], _comparator_2);
    _runLengthsAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_run, _value) {
        /* Statements */
        return _addWithOccurrencesInPlace_3(_answer, _value, _run);
      }, ["run", "value"]),
    );
    return _answer;
  }, ["self", "comparator/2"]),
  "{ :self :comparator/2 |\n\t\tlet answer = Multiset([], comparator/2);\n\t\tself.runLengthsAndValuesDo { :run :value |\n\t\t\tanswer.addWithOccurrences!(value, run)\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "allocatedSize",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_asterisk_2(_size_1(_runLengths_1(_self)), 2n), 3n);
  }, ["self"]),
  "{ :self |\n\t\tself.runLengths.size * 2 + 3\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "associations",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _runLengthsAndValuesCollect_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _hyphenMinusGreaterThanSign_2(_key, _value);
      }, ["key", "value"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.runLengthsAndValuesCollect { :key :value |\n\t\t\tkey -> value\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "at",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atSetRunOffsetAndValue_3(
      _self,
      _index,
      sl.annotateFunction(function (_run, _offset, _value) {
        /* Statements */
        _ifTrue_2(
          _lessThanSign_2(_offset, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _errorInvalidIndex_3(_self, "at", _index);
          }, []),
        );
        _ifTrue_2(
          _greaterThanSignEqualsSign_2(
            _offset,
            _at_2(_runLengths_1(_self), _run),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _indexError_2(_self, _index);
          }, []),
        );
        return _value;
      }, ["run", "offset", "value"]),
    );
  }, ["self", "index"]),
  "{ :self :index |\n\t\tself.atSetRunOffsetAndValue(index) { :run :offset :value |\n\t\t\t(offset < 0).ifTrue {\n\t\t\t\tself.errorInvalidIndex('at', index)\n\t\t\t};\n\t\t\t(offset >= self.runLengths[run]).ifTrue {\n\t\t\t\tself.indexError(index)\n\t\t\t};\n\t\t\tvalue\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "atSetRunOffsetAndValue",
  ["self", "index", "aBlock/3"],
  sl.annotateFunction(function (_self, _index, _aBlock_3) {
    sl.splArityCheck(
      _aBlock_3,
      3,
      "Block definition: _self, _index, _aBlock_3",
    ); /* Statements */
    let _limit = _size_1(_runLengths_1(_self));
    let _run = null;
    let _offset = null;
    _if_3(
      _verticalLine_2(
        _equalsSignEqualsSign_2(_cachedIndex_1(_self), null),
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_index, _cachedIndex_1(_self));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        _run = 1n;
        return _offset = _hyphenMinus_2(_index, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _run = _cachedRun_1(_self);
        return _offset = _plusSign_2(
          _cachedOffset_1(_self),
          _hyphenMinus_2(_index, _cachedIndex_1(_self)),
        );
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSignEqualsSign_2(_run, _limit),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _offset,
              _at_2(_runLengths_1(_self), _run),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _offset = _hyphenMinus_2(_offset, _at_2(_runLengths_1(_self), _run));
        return _run = _plusSign_2(_run, 1n);
      }, []),
    );
    _cachedIndexMutateInPlace_2(_self, _index);
    _cachedRunMutateInPlace_2(_self, _run);
    _cachedOffsetMutateInPlace_2(_self, _offset);
    _ifTrue_2(
      _greaterThanSign_2(_run, _limit),
      sl.annotateFunction(function () {
        /* Statements */
        _run = _hyphenMinus_2(_run, 1n);
        return _offset = _plusSign_2(
          _offset,
          _at_2(_runLengths_1(_self), _run),
        );
      }, []),
    );
    return _aBlock_3(_run, _offset, _at_2(_values_1(_self), _run));
  }, ["self", "index", "aBlock/3"]),
  "{ :self :index :aBlock/3 |\n\t\tlet limit = self.runLengths.size;\n\t\tlet run = nil;\n\t\tlet offset = nil;\n\t\t(\n\t\t\tself.cachedIndex == nil | {\n\t\t\t\tindex < self.cachedIndex\n\t\t\t}\n\t\t).if {\n\t\t\trun := 1;\n\t\t\toffset := index - 1\n\t\t} {\n\t\t\trun := self.cachedRun;\n\t\t\toffset := self.cachedOffset + (index - self.cachedIndex)\n\t\t};\n\t\t{\n\t\t\trun <= limit & {\n\t\t\t\toffset >= self.runLengths[run]\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\toffset := offset - self.runLengths[run];\n\t\t\trun := run + 1\n\t\t};\n\t\tself.cachedIndex := index;\n\t\tself.cachedRun := run;\n\t\tself.cachedOffset := offset;\n\t\t(run > limit).ifTrue {\n\t\t\trun := run - 1;\n\t\t\toffset := offset + self.runLengths[run]\n\t\t};\n\t\taBlock(run, offset, self.values[run])\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "do",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _toDo_3(
      1n,
      _size_1(_runLengths_1(_self)),
      sl.annotateFunction(function (_index) {
        /* Statements */
        let _run = _at_2(_runLengths_1(_self), _index);
        let _value = _at_2(_values_1(_self), _index);
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            _run = _hyphenMinus_2(_run, 1n);
            return _greaterThanSignEqualsSign_2(_run, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _aBlock_1(_value);
          }, []),
        );
      }, ["index"]),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t1.toDo(self.runLengths.size) { :index |\n\t\t\tlet run = self.runLengths[index];\n\t\t\tlet value = self.values[index];\n\t\t\t{\n\t\t\t\trun := run - 1;\n\t\t\t\trun >= 0\n\t\t\t}.whileTrue {\n\t\t\t\taBlock(value)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "first",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_values_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.values[1]\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "includes",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _includes_2(_values_1(_self), _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.values.includes(anObject)\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "indices",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _to_2(1n, _size_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.to(self.size)\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "isEqualBy",
  ["self", "anObject", "aBlock/2"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anObject, _aBlock_2",
    ); /* Statements */
    return _if_3(
      _equalsSignEqualsSign_2(_self, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return true;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isRunArray_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _hasEqualElements_3(
                _runLengths_1(_self),
                _runLengths_1(_anObject),
                _aBlock_2,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _hasEqualElements_3(
                  _values_1(_self),
                  _values_1(_anObject),
                  _aBlock_2,
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aBlock/2"]),
  "{ :self :anObject :aBlock/2 |\n\t\t(self == anObject).if {\n\t\t\ttrue\n\t\t} {\n\t\t\tanObject.isRunArray & {\n\t\t\t\tself.runLengths.hasEqualElements(anObject.runLengths, aBlock/2) & {\n\t\t\t\t\tself.values.hasEqualElements(anObject.values, aBlock/2)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "isSorted",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isSorted_1(_values_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.values.isSorted\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "isSorted",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    return _isSortedBy_2(_values_1(_self), _aBlock_2);
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tself.values.isSortedBy(aBlock/2)\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "isSortedBy",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    return _isSortedBy_2(_values_1(_self), _aBlock_2);
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tself.values.isSortedBy(aBlock/2)\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "last",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_values_1(_self), _size_1(_values_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.values[self.values.size]\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "postCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _runLengthsMutateInPlace_2(_self, _copy_1(_runLengths_1(_self)));
    return _valuesMutateInPlace_2(_self, _copy_1(_values_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.runLengths := self.runLengths.copy;\n\t\tself.values := self.values.copy\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "reverse",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RunArray_2(
      _reverse_1(_runLengths_1(_self)),
      _reverse_1(_values_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tRunArray(self.runLengths.reverse, self.values.reverse)\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "runLengthAt",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atSetRunOffsetAndValue_3(
      _self,
      _index,
      sl.annotateFunction(function (_run, _offset, _value) {
        /* Statements */
        return _hyphenMinus_2(_at_2(_runLengths_1(_self), _run), _offset);
      }, ["run", "offset", "value"]),
    );
  }, ["self", "index"]),
  "{ :self :index |\n\t\tself.atSetRunOffsetAndValue(index) { :run :offset :value |\n\t\t\tself.runLengths[run] - offset\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "runLengthsAndValues",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _runLengthsAndValuesCollect_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return [_key, _value];
      }, ["key", "value"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.runLengthsAndValuesCollect { :key :value |\n\t\t\t[key, value]\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "runLengthsAndValuesCollect",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    return _withCollect_3(_runLengths_1(_self), _values_1(_self), _aBlock_2);
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tself.runLengths.withCollect(self.values, aBlock/2)\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "runLengthsAndValuesDo",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    return _withDo_3(_runLengths_1(_self), _values_1(_self), _aBlock_2);
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tself.runLengths.withDo(self.values, aBlock/2)\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "runLengthsOf",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    let _answer = [];
    _runLengthsAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_run, _value) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_value, _anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _run);
          }, []),
        );
      }, ["run", "value"]),
    );
    return _answer;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tlet answer = [];\n\t\tself.runLengthsAndValuesDo { :run :value |\n\t\t\t(value = anObject).ifTrue {\n\t\t\t\tanswer.add!(run)\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(_runLengths_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.runLengths.sum\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("RunArray(%, %)", [
      _storeString_1(_runLengths_1(_self)),
      _storeString_1(_values_1(_self)),
    ]);
  }, ["self"]),
  "{ :self |\n\t\t'RunArray(%, %)'.format(\n\t\t\t[\n\t\t\t\tself.runLengths.storeString,\n\t\t\t\tself.values.storeString\n\t\t\t]\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "withIndexDo",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    let _index = 0n;
    return _toDo_3(
      1n,
      _size_1(_runLengths_1(_self)),
      sl.annotateFunction(function (_runIndex) {
        /* Statements */
        let _run = _at_2(_runLengths_1(_self), _runIndex);
        let _value = _at_2(_values_1(_self), _runIndex);
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _run = _hyphenMinus_2(_run, 1n),
              0n,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _index = _plusSign_2(_index, 1n);
            return _aBlock_2(_value, _index);
          }, []),
        );
      }, ["runIndex"]),
    );
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tlet index = 0L;\n\t\t1L.toDo(self.runLengths.size) { :runIndex |\n\t\t\tlet run = self.runLengths[runIndex];\n\t\t\tlet value = self.values[runIndex];\n\t\t\t{\n\t\t\t\t(run := run - 1L) >= 0L\n\t\t\t}.whileTrue {\n\t\t\t\tindex := index + 1L;\n\t\t\t\taBlock(value, index)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "RunArray",
  "RunArray",
  "withStartStopAndValueDo",
  ["self", "aBlock/3"],
  sl.annotateFunction(function (_self, _aBlock_3) {
    sl.splArityCheck(
      _aBlock_3,
      3,
      "Block definition: _self, _aBlock_3",
    ); /* Statements */
    let _start = 1n;
    return _withDo_3(
      _runLengths_1(_self),
      _values_1(_self),
      sl.annotateFunction(function (_length, _value) {
        /* Statements */
        let _stop = _hyphenMinus_2(_plusSign_2(_start, _length), 1n);
        _aBlock_3(_start, _stop, _value);
        return _start = _plusSign_2(_stop, 1n);
      }, ["length", "value"]),
    );
  }, ["self", "aBlock/3"]),
  "{ :self :aBlock/3 |\n\t\tlet start = 1L;\n\t\tself.runLengths.withDo(self.values) { :length :value |\n\t\t\tlet stop = start + length - 1L;\n\t\t\taBlock(start, stop, value);\n\t\t\tstart := stop + 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "RunArray",
  "RunArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _runArrayWith_2(_self, _identity_1);
  }, ["self"]),
  "{ :self |\n\t\tself.runArrayWith(identity/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "RunArray",
  "RunArray",
  ["self", "values"],
  sl.annotateFunction(function (_self, _values) {
    /* Statements */
    return _initializeSlots_6(
      _newRunArray_0(),
      _self,
      _values,
      null,
      null,
      null,
    );
  }, ["self", "values"]),
  "{ :self :values |\n\t\tnewRunArray().initializeSlots(self, values, nil, nil, nil)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "RunArray",
  "associationListToRunArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RunArray_2(_collect_2(_self, _key_1), _collect_2(_self, _value_1));
  }, ["self"]),
  "{ :self |\n\t\tRunArray(\n\t\t\tself.collect(key/1),\n\t\t\tself.collect(value/1)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "RunArray",
  "runArrayWith",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _runLengths = [];
    let _values = [];
    let _lastLength = 0n;
    let _lastValue = null;
    let _lastIndex = null;
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _value = _aBlock_1(_each);
        return _if_3(
          _equalsSign_2(_lastValue, _value),
          sl.annotateFunction(function () {
            /* Statements */
            return _lastLength = _plusSign_2(_lastLength, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _greaterThanSign_2(_lastLength, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(_runLengths, _lastLength);
                return _addInPlace_2(_values, _lastValue);
              }, []),
            );
            _lastLength = 1n;
            return _lastValue = _value;
          }, []),
        );
      }, ["each"]),
    );
    _ifTrue_2(
      _greaterThanSign_2(_lastLength, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_runLengths, _lastLength);
        return _addInPlace_2(_values, _lastValue);
      }, []),
    );
    return _RunArray_2(_runLengths, _values);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet runLengths = [];\n\t\tlet values = [];\n\t\tlet lastLength = 0L;\n\t\tlet lastValue = nil;\n\t\tlet lastIndex = nil;\n\t\tself.do { :each |\n\t\t\tlet value = aBlock(each);\n\t\t\t(lastValue = value).if {\n\t\t\t\tlastLength := lastLength + 1L\n\t\t\t} {\n\t\t\t\t(lastLength > 0L).ifTrue {\n\t\t\t\t\trunLengths.add!(lastLength);\n\t\t\t\t\tvalues.add!(lastValue)\n\t\t\t\t};\n\t\t\t\tlastLength := 1L;\n\t\t\t\tlastValue := value\n\t\t\t}\n\t\t};\n\t\t(lastLength > 0L).ifTrue {\n\t\t\trunLengths.add!(lastLength);\n\t\t\tvalues.add!(lastValue)\n\t\t};\n\t\tRunArray(runLengths, values)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "RunArray",
  "runLengths",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _runLengths_1(_RunArray_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tRunArray(self).runLengths\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "RunArray",
  "runLengthsOf",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _runLengthsOf_2(_RunArray_1(_self), _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tRunArray(self).runLengthsOf(anObject)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "RunArray",
  "RunArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RunArray_1(_List_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tRunArray(List(self))\n\t}",
);
