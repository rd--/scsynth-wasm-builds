sl.extendTypeOrTraitWithMethod(
  "List",
  "Apl",
  "expand",
  ["self", "counts"],
  sl.annotateFunction(function (_self, _counts) {
    /* Statements */
    let _index = 0n;
    let _zero = _zero_1(_first_1(_self));
    return _collectCatenate_2(
      _counts,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_each, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _index = _plusSign_2(_index, 1n);
            return _List_2(_each, _at_2(_self, _index));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _List_2(_max_2(_abs_1(_each), 1n), _zero);
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "counts"]),
  "{ :self :counts |\n\t\tlet index = 0;\n\t\tlet zero = self.first.zero;\n\t\tcounts.collectCatenate { :each |\n\t\t\t(each > 0).if {\n\t\t\t\tindex := index + 1;\n\t\t\t\tList(each, self[index])\n\t\t\t} {\n\t\t\t\tList(each.abs.max(1), zero)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Apl",
  "find",
  ["haystack", "needle"],
  sl.annotateFunction(function (_haystack, _needle) {
    /* Statements */
    let _needleSize = _size_1(_needle);
    let _haystackSize = _size_1(_haystack);
    return _collect_2(
      _indices_1(_haystack),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _endIndex = _hyphenMinus_2(_plusSign_2(_each, _needleSize), 1n);
        return _if_3(
          _greaterThanSign_2(_endIndex, _haystackSize),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _boole_1(
              _equalsSign_2(
                _needle,
                _copyFromTo_3(_haystack, _each, _endIndex),
              ),
            );
          }, []),
        );
      }, ["each"]),
    );
  }, ["haystack", "needle"]),
  "{ :haystack :needle |\n\t\tlet needleSize = needle.size;\n\t\tlet haystackSize = haystack.size;\n\t\thaystack.indices.collect { :each |\n\t\t\tlet endIndex = each + needleSize - 1;\n\t\t\t(endIndex > haystackSize).if {\n\t\t\t\t0\n\t\t\t} {\n\t\t\t\t(needle = haystack.copyFromTo(each, endIndex)).boole\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Apl",
  "gradeDown",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reverse_1(_collect_2(_sortWithIndices_1(_self), _value_1));
  }, ["self"]),
  "{ :self |\n\t\tself.sortWithIndices.collect(value/1).reverse\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Apl",
  "gradeUp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_sortWithIndices_1(_self), _value_1);
  }, ["self"]),
  "{ :self |\n\t\tself.sortWithIndices.collect(value/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Apl",
  "laminate",
  ["alpha", "beta"],
  sl.annotateFunction(function (_alpha, _beta) {
    /* Statements */
    return _extendToBeOfEqualSize_1([_alpha, _beta]);
  }, ["alpha", "beta"]),
  "{ :alpha :beta |\n\t\t[alpha, beta].extendToBeOfEqualSize\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Apl",
  "membership",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _boole_1(_includes_2(_aCollection, _each));
      }, ["each"]),
    );
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\tself.collect { :each |\n\t\t\taCollection.includes(each).boole\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Apl",
  "partitionApl",
  ["self", "aSequence"],
  sl.annotateFunction(function (_self, _aSequence) {
    /* Statements */
    let _previous = 0n;
    let _start = 1n;
    let _answer = [];
    _withIndexDo_2(
      _aSequence,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        _ifTrue_2(
          _verticalLine_2(
            _greaterThanSign_2(_each, _previous),
            sl.annotateFunction(function () {
              /* Statements */
              return _ampersand_2(
                _equalsSign_2(_each, 0n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _exclamationMarkEqualsSign_2(_previous, 0n);
                }, []),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _ampersand_2(
                _greaterThanSign_2(_index, _start),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _exclamationMarkEqualsSign_2(_previous, 0n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(
                  _answer,
                  _copyFromTo_3(_self, _start, _hyphenMinus_2(_index, 1n)),
                );
              }, []),
            );
            return _start = _index;
          }, []),
        );
        return _previous = _each;
      }, ["each", "index"]),
    );
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_last_1(_aSequence), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _copyFromTo_3(_self, _start, _size_1(_self)),
        );
      }, []),
    );
    return _answer;
  }, ["self", "aSequence"]),
  "{ :self :aSequence |\n\t\tlet previous = 0;\n\t\tlet start = 1;\n\t\tlet answer = [];\n\t\taSequence.withIndexDo { :each :index |\n\t\t\t(each > previous | { each = 0 & { previous != 0 }}).ifTrue {\n\t\t\t\t(index > start & { previous != 0 }).ifTrue {\n\t\t\t\t\tanswer.add!(self.copyFromTo(start, index - 1))\n\t\t\t\t};\n\t\t\t\tstart := index\n\t\t\t};\n\t\t\tprevious := each\n\t\t};\n\t\t(aSequence.last != 0).ifTrue {\n\t\t\tanswer.add!(self.copyFromTo(start, self.size))\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Apl",
  "expand",
  ["self", "counts"],
  sl.annotateFunction(function (_self, _counts) {
    /* Statements */
    return _stringCatenate_1(_expand_2(_characters_1(_self), _counts));
  }, ["self", "counts"]),
  "{ :self :counts |\n\t\tself.characters.expand(counts).stringCatenate\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Apl",
  "find",
  ["haystack", "needle"],
  sl.annotateFunction(function (_haystack, _needle) {
    /* Statements */
    return _find_2(_characters_1(_haystack), _characters_1(_needle));
  }, ["haystack", "needle"]),
  "{ :haystack :needle |\n\t\thaystack.characters.find(needle.characters)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Apl",
  "gradeDown",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _gradeDown_1(_characters_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.characters.gradeDown\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Apl",
  "gradeUp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _gradeUp_1(_characters_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.characters.gradeUp\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Apl",
  "membership",
  ["self", "aString"],
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _membership_2(_characters_1(_self), _characters_1(_aString));
  }, ["self", "aString"]),
  "{ :self :aString |\n\t\tself.characters.membership(aString.characters)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Apl",
  "partitionApl",
  ["self", "aSequence"],
  sl.annotateFunction(function (_self, _aSequence) {
    /* Statements */
    return _collect_2(
      _partitionApl_2(_characters_1(_self), _aSequence),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _stringCatenate_1(_each);
      }, ["each"]),
    );
  }, ["self", "aSequence"]),
  "{ :self :aSequence |\n\t\tself.characters.partitionApl(aSequence).collect { :each |\n\t\t\teach.stringCatenate\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Apl",
  "rank",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
  "{ :self |\n\t\t1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Apl",
  "shape",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_size_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.size]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Apl",
  "withCollect",
  ["self", "aString", "aBlock/2"],
  sl.annotateFunction(function (_self, _aString, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aString, _aBlock_2",
    ); /* Statements */
    return _withCollect_3(
      _characters_1(_self),
      _characters_1(_aString),
      _aBlock_2,
    );
  }, ["self", "aString", "aBlock/2"]),
  "{ :self :aString :aBlock/2 |\n\t\tself.characters.withCollect(aString.characters, aBlock/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Apl",
  "fork",
  ["g/2", "f/1", "h/1"],
  sl.annotateFunction(function (_g_2, _f_1, _h_1) {
    sl.splArityCheck(_g_2, 2, "Block definition: _g_2, _f_1, _h_1");
    sl.splArityCheck(_f_1, 1, "Block definition: _g_2, _f_1, _h_1");
    sl.splArityCheck(
      _h_1,
      1,
      "Block definition: _g_2, _f_1, _h_1",
    ); /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _g_2(_f_1(_x), _h_1(_x));
    }, ["x"]);
  }, ["g/2", "f/1", "h/1"]),
  "{ :g/2 :f/1 :h/1 |\n\t\t{ :x |\n\t\t\tg(f(x), h(x))\n\t\t}\n\t}",
);
