/*  Requires: BlockStream  */

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Ls",
  "lsCons",
  ["anObject", "aStream"],
  sl.annotateFunction(function (_anObject, _aStream) {
    /* Statements */
    return _lsCat_1([_lsOnce_1(_anObject), _aStream]);
  }, ["anObject", "aStream"]),
  "{ :anObject :aStream |\n\t\tlsCat([lsOnce(anObject), aStream])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Ls",
  "lsConstant",
  ["anObject"],
  sl.annotateFunction(function (_anObject) {
    /* Statements */
    return _lsForever_1(_anObject);
  }, ["anObject"]),
  "{ :anObject |\n\t\tlsForever(anObject)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Ls",
  "lsForever",
  ["anObject"],
  sl.annotateFunction(function (_anObject) {
    /* Statements */
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _anObject;
      }, []),
      sl.annotateFunction(function () {
      }, []),
    );
  }, ["anObject"]),
  "{ :anObject |\n\t\tBlockStream {\n\t\t\tanObject\n\t\t} {\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Ls",
  "lsOnce",
  ["anObject"],
  sl.annotateFunction(function (_anObject) {
    /* Statements */
    return _Stream_1([_anObject]);
  }, ["anObject"]),
  "{ :anObject |\n\t\tStream[anObject]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Ls",
  "lsUnfold",
  ["aBlock/1", "start"],
  sl.annotateFunction(function (_aBlock_1, _start) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _aBlock_1, _start",
    ); /* Statements */
    let _nextItem = _start;
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _nextItem;
        _nextItem = _aBlock_1(_nextItem);
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _nextItem = _start;
      }, []),
    );
  }, ["aBlock/1", "start"]),
  "{ :aBlock/1 :start |\n\t\tlet nextItem = start;\n\t\tBlockStream {\n\t\t\tlet answer = nextItem;\n\t\t\tnextItem := aBlock(nextItem);\n\t\t\tanswer\n\t\t} {\n\t\t\tnextItem := start\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Ls",
  "lsUnfold",
  ["aBlock/1", "start", "length"],
  sl.annotateFunction(function (_aBlock_1, _start, _length) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _aBlock_1, _start, _length",
    ); /* Statements */
    return _take_2(_lsUnfold_2(_aBlock_1, _start), _length);
  }, ["aBlock/1", "start", "length"]),
  "{ :aBlock/1 :start :length |\n\t\tlsUnfold(aBlock/1, start).take(length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Ls",
  "lsFin",
  ["count", "input"],
  sl.annotateFunction(function (_count, _input) {
    /* Statements */
    return _take_2(_input, _count);
  }, ["count", "input"]),
  "{ :count :input |\n\t\tinput.take(count)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Ls",
  "lsFin",
  ["count", "input"],
  sl.annotateFunction(function (_count, _input) {
    /* Statements */
    return _take_2(_input, _count);
  }, ["count", "input"]),
  "{ :count :input |\n\t\tinput.take(count)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Ls",
  "lsGeom",
  ["start", "grow", "length"],
  sl.annotateFunction(function (_start, _grow, _length) {
    /* Statements */
    return _lsUnfold_3(
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _asterisk_2(_each, _grow);
      }, ["each"]),
      _start,
      _length,
    );
  }, ["start", "grow", "length"]),
  "{ :start :grow :length |\n\t\tlsUnfold({ :each | each * grow }, start, length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Ls",
  "lsSeries",
  ["start", "step", "length"],
  sl.annotateFunction(function (_start, _step, _length) {
    /* Statements */
    return _lsUnfold_3(
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _plusSign_2(_each, _step);
      }, ["each"]),
      _start,
      _length,
    );
  }, ["start", "step", "length"]),
  "{ :start :step :length |\n\t\tlsUnfold({ :each | each + step }, start, length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsAt",
  ["list", "indices"],
  sl.annotateFunction(function (_list, _indices) {
    /* Statements */
    return _collect_2(
      _indices,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _at_2(_list, _each);
      }, ["each"]),
    );
  }, ["list", "indices"]),
  "{ :list :indices |\n\t\tindices.collect { :each |\n\t\t\tlist[each]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsAtFold",
  ["list", "indices"],
  sl.annotateFunction(function (_list, _indices) {
    /* Statements */
    return _collect_2(
      _indices,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atFold_2(_list, _each);
      }, ["each"]),
    );
  }, ["list", "indices"]),
  "{ :list :indices |\n\t\tindices.collect { :each |\n\t\t\tlist.atFold(each)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsAtWrap",
  ["list", "indices"],
  sl.annotateFunction(function (_list, _indices) {
    /* Statements */
    return _collect_2(
      _indices,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atWrap_2(_list, _each);
      }, ["each"]),
    );
  }, ["list", "indices"]),
  "{ :list :indices |\n\t\tindices.collect { :each |\n\t\t\tlist.atWrap(each)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsCat",
  ["list"],
  sl.annotateFunction(function (_list) {
    /* Statements */
    let _index = 1n;
    _collectInPlace_2(_list, _lsOnce_1);
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_index, _size_1(_list)),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _nextItem = _next_1(_at_2(_list, _index));
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _isNil_1(_nextItem),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSign_2(_index, _size_1(_list));
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _index = _plusSign_2(_index, 1n);
                return _nextItem = _next_1(_at_2(_list, _index));
              }, []),
            );
            return _nextItem;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(_list, _resetInPlace_1);
        return _index = 1n;
      }, []),
    );
  }, ["list"]),
  "{ :list |\n\t\tlet index = 1;\n\t\tlist.collect!(lsOnce/1);\n\t\tBlockStream {\n\t\t\t(index > list.size).if {\n\t\t\t\tnil\n\t\t\t} {\n\t\t\t\tlet nextItem = list[index].next;\n\t\t\t\t{\n\t\t\t\t\tnextItem.isNil & {\n\t\t\t\t\t\tindex < list.size\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tindex := index + 1;\n\t\t\t\t\tnextItem := list[index].next\n\t\t\t\t};\n\t\t\t\tnextItem\n\t\t\t}\n\t\t} {\n\t\t\tlist.do(reset!/1);\n\t\t\tindex := 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsCyc",
  ["list"],
  sl.annotateFunction(function (_list) {
    /* Statements */
    return _lsSeq_2(_list, Infinity);
  }, ["list"]),
  "{ :list |\n\t\tlsSeq(list, Infinity)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsLace",
  ["list"],
  sl.annotateFunction(function (_list) {
    /* Statements */
    let _index = 1n;
    _collectInPlace_2(_list, _lsForever_1);
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _nextItem = _next_1(_at_2(_list, _index));
        _if_3(
          _greaterThanSignEqualsSign_2(_index, _size_1(_list)),
          sl.annotateFunction(function () {
            /* Statements */
            return _index = 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _index = _plusSign_2(_index, 1n);
          }, []),
        );
        return _nextItem;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(_list, _resetInPlace_1);
        return _index = 1n;
      }, []),
    );
  }, ["list"]),
  "{ :list |\n\t\tlet index = 1;\n\t\tlist.collect!(lsForever/1);\n\t\tBlockStream {\n\t\t\tlet nextItem = list[index].next;\n\t\t\t(index >= list.size).if {\n\t\t\t\tindex := 1\n\t\t\t} {\n\t\t\t\tindex := index + 1\n\t\t\t};\n\t\t\tnextItem\n\t\t} {\n\t\t\tlist.do(reset!/1);\n\t\t\tindex := 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsLace",
  ["list", "count"],
  sl.annotateFunction(function (_list, _count) {
    /* Statements */
    return _take_2(_lsLace_1(_list), _count);
  }, ["list", "count"]),
  "{ :list :count |\n\t\tlsLace(list).take(count)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsPermutations",
  ["list"],
  sl.annotateFunction(function (_list) {
    /* Statements */
    let _local = _copy_1(_list);
    let _nextItem = _local;
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _copy_1(_nextItem);
        _nextItem = _nextPermutationLexicographicInPlace_1(_local);
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _local = _copy_1(_list);
      }, []),
    );
  }, ["list"]),
  "{ :list |\n\t\tlet local = list.copy;\n\t\tlet nextItem = local;\n\t\tBlockStream {\n\t\t\tlet answer = nextItem.copy;\n\t\t\tnextItem := local.nextPermutationLexicographic!;\n\t\t\tanswer\n\t\t} {\n\t\t\tlocal := list.copy\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsRand",
  ["list", "randomNumberGenerator"],
  sl.annotateFunction(function (_list, _randomNumberGenerator) {
    /* Statements */
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _randomChoice_3(_list, _randomNumberGenerator, []);
      }, []),
      sl.annotateFunction(function () {
      }, []),
    );
  }, ["list", "randomNumberGenerator"]),
  "{ :list :randomNumberGenerator |\n\t\tBlockStream {\n\t\t\tlist.randomChoice(randomNumberGenerator, [])\n\t\t} {\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsRand",
  ["list", "count", "randomNumberGenerator"],
  sl.annotateFunction(function (_list, _count, _randomNumberGenerator) {
    /* Statements */
    return _take_2(_lsRand_2(_list, _randomNumberGenerator), _count);
  }, ["list", "count", "randomNumberGenerator"]),
  "{ :list :count :randomNumberGenerator |\n\t\tlsRand(list, randomNumberGenerator).take(count)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsSeq",
  ["list", "repeats"],
  sl.annotateFunction(function (_list, _repeats) {
    /* Statements */
    return _lsN_2(_lsCat_1(_list), _repeats);
  }, ["list", "repeats"]),
  "{ :list :repeats |\n\t\tlsN(lsCat(list), repeats)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsSer",
  ["list", "count"],
  sl.annotateFunction(function (_list, _count) {
    /* Statements */
    return _lsTake_2(_lsCyc_1(_list), _count);
  }, ["list", "count"]),
  "{ :list :count |\n\t\tlsTake(lsCyc(list), count)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsSwitch",
  ["list", "which"],
  sl.annotateFunction(function (_list, _which) {
    /* Statements */
    _collectInPlace_2(_list, _lsOnce_1);
    _which = _lsForever_1(_which);
    let _index = _next_1(_which);
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _nextItem = _next_1(_at_2(_list, _index));
        _ifNil_2(
          _nextItem,
          sl.annotateFunction(function () {
            /* Statements */
            _resetInPlace_1(_at_2(_list, _index));
            _index = _next_1(_which);
            return _nextItem = _next_1(_at_2(_list, _index));
          }, []),
        );
        return _nextItem;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(_list, _resetInPlace_1);
        return _resetInPlace_1(_which);
      }, []),
    );
  }, ["list", "which"]),
  "{ :list :which |\n\t\tlist.collect!(lsOnce/1);\n\t\twhich := lsForever(which);\n\t\tlet index = which.next;\n\t\tBlockStream {\n\t\t\tlet nextItem = list[index].next;\n\t\t\tnextItem.ifNil {\n\t\t\t\tlist[index].reset!;\n\t\t\t\tindex := which.next;\n\t\t\t\tnextItem := list[index].next\n\t\t\t};\n\t\t\tnextItem\n\t\t} {\n\t\t\tlist.do(reset!/1);\n\t\t\twhich.reset!\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsSwitch1",
  ["list", "which"],
  sl.annotateFunction(function (_list, _which) {
    /* Statements */
    _collectInPlace_2(_list, _lsForever_1);
    _which = _lsForever_1(_which);
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _next_1(_at_2(_list, _next_1(_which)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(_list, _resetInPlace_1);
        return _resetInPlace_1(_which);
      }, []),
    );
  }, ["list", "which"]),
  "{ :list :which |\n\t\tlist.collect!(lsForever/1);\n\t\twhich := lsForever(which);\n\t\tBlockStream {\n\t\t\tlist[which.next].next\n\t\t} {\n\t\t\tlist.do(reset!/1);\n\t\t\twhich.reset!\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsTuple",
  ["list", "repeats"],
  sl.annotateFunction(function (_list, _repeats) {
    /* Statements */
    let _count = _repeats;
    _collectInPlace_2(_list, _lsOnce_1);
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_count, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _nextList = _collect_2(_list, _next_1);
            _ifTrue_2(
              _anySatisfy_2(_nextList, _isNil_1),
              sl.annotateFunction(function () {
                /* Statements */
                _count = _hyphenMinus_2(_count, 1n);
                _do_2(_list, _resetInPlace_1);
                return _nextList = _collect_2(_list, _next_1);
              }, []),
            );
            return _nextList;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(_list, _resetInPlace_1);
        return _count = _repeats;
      }, []),
    );
  }, ["list", "repeats"]),
  "{ :list :repeats |\n\t\tlet count = repeats;\n\t\tlist.collect!(lsOnce/1);\n\t\tBlockStream {\n\t\t\t(count <= 0).if {\n\t\t\t\tnil\n\t\t\t} {\n\t\t\t\tlet nextList = list.collect(next/1);\n\t\t\t\tnextList.anySatisfy(isNil/1).ifTrue {\n\t\t\t\t\tcount := count - 1;\n\t\t\t\t\tlist.do(reset!/1);\n\t\t\t\t\tnextList := list.collect(next/1)\n\t\t\t\t};\n\t\t\t\tnextList\n\t\t\t}\n\t\t} {\n\t\t\tlist.do(reset!/1);\n\t\t\tcount := repeats\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsWalk",
  ["list", "steps"],
  sl.annotateFunction(function (_list, _steps) {
    /* Statements */
    return _lsAtFold_2(_list, _lsAccum_1(_lsConstant_1(_steps)));
  }, ["list", "steps"]),
  "{ :list :steps |\n\t\tlsAtFold(list, lsAccum(lsConstant(steps)))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsXRand",
  ["list", "randomNumberGenerator"],
  sl.annotateFunction(function (_list, _randomNumberGenerator) {
    /* Statements */
    return _lsRemDup_1(_lsRand_2(_list, _randomNumberGenerator));
  }, ["list", "randomNumberGenerator"]),
  "{ :list :randomNumberGenerator |\n\t\tlsRemDup(lsRand(list, randomNumberGenerator))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Ls",
  "lsXRand",
  ["list", "count", "randomNumberGenerator"],
  sl.annotateFunction(function (_list, _count, _randomNumberGenerator) {
    /* Statements */
    return _take_2(_lsXRand_2(_list, _randomNumberGenerator), _count);
  }, ["list", "count", "randomNumberGenerator"]),
  "{ :list :count :randomNumberGenerator |\n\t\tlsXRand(list, randomNumberGenerator).take(count)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsAccum",
  ["input"],
  sl.annotateFunction(function (_input) {
    /* Statements */
    return _lsScan_2(_input, _plusSign_2);
  }, ["input"]),
  "{ :input |\n\t\tlsScan(input, +)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsAdjacent",
  ["input", "aBlock/2"],
  sl.annotateFunction(function (_input, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _input, _aBlock_2",
    ); /* Statements */
    let _previousItem = _next_1(_input);
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _nextItem = _next_1(_input);
        return _if_3(
          _isNil_1(_nextItem),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _answer = _aBlock_2(_previousItem, _nextItem);
            _previousItem = _nextItem;
            return _answer;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_input);
        return _previousItem = _next_1(_input);
      }, []),
    );
  }, ["input", "aBlock/2"]),
  "{ :input :aBlock/2 |\n\t\tlet previousItem = input.next;\n\t\tBlockStream {\n\t\t\tlet nextItem = input.next;\n\t\t\tnextItem.isNil.if {\n\t\t\t\tnil\n\t\t\t} {\n\t\t\t\tlet answer = aBlock(previousItem, nextItem);\n\t\t\t\tpreviousItem := nextItem;\n\t\t\t\tanswer\n\t\t\t}\n\t\t} {\n\t\t\tinput.reset!;\n\t\t\tpreviousItem := input.next\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsClump",
  ["input", "size"],
  sl.annotateFunction(function (_input, _size) {
    /* Statements */
    _size = _lsForever_1(_size);
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _nextOrUpToEnd_2(_input, _next_1(_size));
        return _if_3(
          _isEmpty_1(_answer),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_input);
        return _resetInPlace_1(_size);
      }, []),
    );
  }, ["input", "size"]),
  "{ :input :size |\n\t\tsize := lsForever(size);\n\t\tBlockStream {\n\t\t\tlet answer = input.nextOrUpToEnd(size.next);\n\t\t\tanswer.isEmpty.if {\n\t\t\t\tnil\n\t\t\t} {\n\t\t\t\tanswer\n\t\t\t}\n\t\t} {\n\t\t\tinput.reset!;\n\t\t\tsize.reset!\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsClutch",
  ["input", "latch", "initialValue"],
  sl.annotateFunction(function (_input, _latch, _initialValue) {
    /* Statements */
    let _previous = _initialValue;
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _Boolean_1(_next_1(_latch)),
          sl.annotateFunction(function () {
            /* Statements */
            return _previous = _next_1(_input);
          }, []),
        );
        return _previous;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_input);
        return _resetInPlace_1(_latch);
      }, []),
    );
  }, ["input", "latch", "initialValue"]),
  "{ :input :latch :initialValue |\n\t\tlet previous = initialValue;\n\t\tBlockStream {\n\t\t\tlatch.next.Boolean.ifTrue {\n\t\t\t\tprevious := input.next\n\t\t\t};\n\t\t\tprevious\n\t\t} {\n\t\t\tinput.reset!;\n\t\t\tlatch.reset!\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsCollect",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _collect_2(_self, _aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.collect(aBlock/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsConstant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsDiff",
  ["input"],
  sl.annotateFunction(function (_input) {
    /* Statements */
    return _lsAdjacent_2(_input, _swap_1(_hyphenMinus_2));
  }, ["input"]),
  "{ :input |\n\t\tlsAdjacent(input, -.swap)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsDrop",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _drop_2(_self, _anInteger);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.drop(anInteger)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsDupEach",
  ["input", "repeats"],
  sl.annotateFunction(function (_input, _repeats) {
    /* Statements */
    return _duplicateEach_2(_input, _lsForever_1(_repeats));
  }, ["input", "repeats"]),
  "{ :input :repeats |\n\t\tinput.duplicateEach(lsForever(repeats))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsFold",
  ["input", "aBlock/2"],
  sl.annotateFunction(function (_input, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _input, _aBlock_2",
    ); /* Statements */
    return _lsLast_1(_lsScan_2(_input, _aBlock_2));
  }, ["input", "aBlock/2"]),
  "{ :input :aBlock/2 |\n\t\tlsLast(lsScan(input, aBlock/2))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsForever",
  ["input"],
  sl.annotateFunction(function (_input) {
    /* Statements */
    return _lsN_2(_input, Infinity);
  }, ["input"]),
  "{ :input |\n\t\tlsN(input, Infinity)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsLast",
  ["input"],
  sl.annotateFunction(function (_input) {
    /* Statements */
    let _answer = _next_1(_input);
    let _nextItem = null;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _nextItem = _next_1(_input);
        return _isNotNil_1(_nextItem);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer = _nextItem;
      }, []),
    );
    return _answer;
  }, ["input"]),
  "{ :input |\n\t\tlet answer = input.next;\n\t\tlet nextItem = nil;\n\t\t{\n\t\t\tnextItem := input.next;\n\t\t\tnextItem.isNotNil\n\t\t}.whileTrue {\n\t\t\tanswer := nextItem\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsN",
  ["input", "repeats"],
  sl.annotateFunction(function (_input, _repeats) {
    /* Statements */
    return _repeat_2(_input, _repeats);
  }, ["input", "repeats"]),
  "{ :input :repeats |\n\t\tinput.repeat(repeats)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsOnce",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsRemDup",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _removeSuccesiveDuplicates_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.removeSuccesiveDuplicates\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsScan",
  ["input", "aBlock/2"],
  sl.annotateFunction(function (_input, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _input, _aBlock_2",
    ); /* Statements */
    return _scan_2(_input, _aBlock_2);
  }, ["input", "aBlock/2"]),
  "{ :input :aBlock/2 |\n\t\tinput.scan(aBlock/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsSlidingWindows",
  ["input", "windowSize", "stepSize"],
  sl.annotateFunction(function (_input, _windowSize, _stepSize) {
    /* Statements */
    let _overlap = _max_2(_hyphenMinus_2(_windowSize, _stepSize), 0n);
    let _require = _hyphenMinus_2(_windowSize, _overlap);
    let _skipSize = _max_2(_hyphenMinus_2(_stepSize, _windowSize), 0n);
    let _window = _next_2(_input, _overlap);
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _current = _nextOrUpToEnd_2(_input, _require);
        return _if_3(
          _exclamationMarkEqualsSign_2(_size_1(_current), _require),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _answer = _plusSignPlusSign_2(_window, _current);
            _ifTrue_2(
              _greaterThanSign_2(_skipSize, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _next_2(_input, _skipSize);
              }, []),
            );
            _addAllInPlace_2(_window, _current);
            _removeFirstInPlace_2(_window, _require);
            return _answer;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_input);
        return _window = _next_2(_input, _overlap);
      }, []),
    );
  }, ["input", "windowSize", "stepSize"]),
  "{ :input :windowSize :stepSize |\n\t\tlet overlap = (windowSize - stepSize).max(0);\n\t\tlet require = windowSize - overlap;\n\t\tlet skipSize = (stepSize - windowSize).max(0);\n\t\tlet window = input.next(overlap);\n\t\tBlockStream {\n\t\t\tlet current = input.nextOrUpToEnd(require);\n\t\t\t(current.size != require).if {\n\t\t\t\tnil\n\t\t\t} {\n\t\t\t\tlet answer = window ++ current;\n\t\t\t\t(skipSize > 0).ifTrue {\n\t\t\t\t\tinput.next(skipSize)\n\t\t\t\t};\n\t\t\t\twindow.addAll!(current);\n\t\t\t\twindow.removeFirst!(require);\n\t\t\t\tanswer\n\t\t\t}\n\t\t} {\n\t\t\tinput.reset!;\n\t\t\twindow := input.next(overlap)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsTake",
  ["input", "anInteger"],
  sl.annotateFunction(function (_input, _anInteger) {
    /* Statements */
    return _take_2(_input, _anInteger);
  }, ["input", "anInteger"]),
  "{ :input :anInteger |\n\t\tinput.take(anInteger)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsTrace",
  ["input"],
  sl.annotateFunction(function (_input) {
    /* Statements */
    return _collect_2(
      _input,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _printLine_1(_each);
        return _each;
      }, ["each"]),
    );
  }, ["input"]),
  "{ :input |\n\t\tinput.collect { :each |\n\t\t\teach.printLine;\n\t\t\teach\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "play",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _absoluteTime = _absoluteTime_1(_system);
    let _sessionTime = _sessionTime_1(_system);
    let _timeDifference = _hyphenMinus_2(_absoluteTime, _sessionTime);
    return _schedule_1(sl.annotateFunction(function (_currentTime) {
      /* Statements */
      let _nextEvent = _next_1(_self);
      return _ifNil_3(
        _nextEvent,
        sl.annotateFunction(function () {
          /* Statements */
          return null;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _dur = _at_2(_nextEvent, "dur");
          let _events = _multiChannelExpand_1(_nextEvent);
          let _packets = _collectCatenate_2(
            _events,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _asPatternEventMessages_2(
                _each,
                _plusSign_2(_currentTime, _timeDifference),
              );
            }, ["each"]),
          );
          _do_2(
            _packets,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _sendOsc_2(_scSynth_1(_system), _each);
            }, ["each"]),
          );
          return _dur;
        }, []),
      );
    }, ["currentTime"]));
  }, ["self"]),
  "{ :self |\n\t\tlet absoluteTime = system.absoluteTime;\n\t\tlet sessionTime = system.sessionTime;\n\t\tlet timeDifference = absoluteTime - sessionTime;\n\t\t{ :currentTime |\n\t\t\tlet nextEvent = self.next;\n\t\t\tnextEvent.ifNil {\n\t\t\t\tnil\n\t\t\t} {\n\t\t\t\tlet dur = nextEvent['dur'];\n\t\t\t\tlet events = nextEvent.multiChannelExpand;\n\t\t\t\tlet packets = events.collectCatenate { :each |\n\t\t\t\t\teach.asPatternEventMessages(currentTime + timeDifference)\n\t\t\t\t};\n\t\t\t\tpackets.do { :each |\n\t\t\t\t\tsystem.scSynth.sendOsc(each)\n\t\t\t\t};\n\t\t\t\tdur\n\t\t\t}\n\t\t}.schedule\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Record",
  "Ls",
  "asPatternEventMessages",
  ["self", "currentTime"],
  sl.annotateFunction(function (_self, _currentTime) {
    /* Statements */
    let _latency = 0.2;
    let _instrument = _at_2(_self, "instrument");
    let _synthId = _plusSign_2(100n, _uniqueIdentifier_1(_system));
    let _addAction = 0n;
    let _targetNode = 1n;
    let _sNewMessage = _OscMessage_2(
      "/s_new",
      _plusSignPlusSign_2(
        [_instrument, _synthId, _addAction, _targetNode],
        _collectCatenate_2(
          _associations_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return [_key_1(_each), _value_1(_each)];
          }, ["each"]),
        ),
      ),
    );
    let _sNewBundle = _OscBundle_2(_plusSign_2(_currentTime, _latency), [
      _sNewMessage,
    ]);
    return _if_3(
      _includesKey_2(_self, "gate"),
      sl.annotateFunction(function () {
        /* Statements */
        let _sustain = _at_2(_self, "sustain");
        let _releaseTime = _plusSign_2(_currentTime, _sustain);
        let _nSetMessage = _OscMessage_2("/n_set", [_synthId, "gate", 0n]);
        let _nSetBundle = _OscBundle_2(_plusSign_2(_releaseTime, _latency), [
          _nSetMessage,
        ]);
        return [_sNewBundle, _nSetBundle];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [_sNewBundle];
      }, []),
    );
  }, ["self", "currentTime"]),
  "{ :self :currentTime |\n\t\tlet latency = 0.2; /* Preferences */\n\t\tlet instrument = self['instrument'];\n\t\tlet synthId = 100 + system.uniqueIdentifier; /* Node allocator */\n\t\tlet addAction = 0;\n\t\tlet targetNode = 1;\n\t\tlet sNewMessage = OscMessage(\n\t\t\t'/s_new',\n\t\t\t[\n\t\t\t\tinstrument,\n\t\t\t\tsynthId,\n\t\t\t\taddAction,\n\t\t\t\ttargetNode\n\t\t\t] ++ self.associations.collectCatenate { :each |\n\t\t\t\t[\n\t\t\t\t\teach.key,\n\t\t\t\t\teach.value\n\t\t\t\t]\n\t\t\t}\n\t\t);\n\t\tlet sNewBundle = OscBundle(currentTime + latency, [sNewMessage]);\n\t\tself.includesKey('gate').if {\n\t\t\tlet sustain = self['sustain'];\n\t\t\tlet releaseTime = currentTime + sustain;\n\t\t\tlet nSetMessage = OscMessage('/n_set', [synthId, 'gate', 0]);\n\t\t\tlet nSetBundle = OscBundle(releaseTime + latency, [nSetMessage]);\n\t\t\t[sNewBundle, nSetBundle]\n\t\t} {\n\t\t\t[sNewBundle]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Record",
  "Ls",
  "lsBind",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _isAtEnd = false;
    _collectInPlace_2(_self, _lsConstant_1);
    return _BlockStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isAtEnd,
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _nextList = _collect_2(_self, _next_1);
            return _if_3(
              _anySatisfy_2(_nextList, _isNil_1),
              sl.annotateFunction(function () {
                /* Statements */
                _isAtEnd = true;
                return null;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _nextList;
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(_self, _resetInPlace_1);
        return _isAtEnd = false;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet isAtEnd = false;\n\t\tself.collect!(lsConstant/1);\n\t\tBlockStream {\n\t\t\tisAtEnd.if {\n\t\t\t\tnil\n\t\t\t} {\n\t\t\t\tlet nextList = self.collect(next/1);\n\t\t\t\tnextList.anySatisfy(isNil/1).if {\n\t\t\t\t\tisAtEnd := true;\n\t\t\t\t\tnil\n\t\t\t\t} {\n\t\t\t\t\tnextList\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tself.do(reset!/1);\n\t\t\tisAtEnd := false\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Ls",
  "lsBeta",
  ["low", "high", "p1", "p2", "length", "randomNumberGenerator"],
  sl.annotateFunction(
    function (_low, _high, _p1, _p2, _length, _randomNumberGenerator) {
      /* Statements */
      _low = _lsConstant_1(_low);
      _high = _lsConstant_1(_high);
      _p1 = _lsConstant_1(_p1);
      _p2 = _lsConstant_1(_p2);
      return _take_2(
        _BlockStream_2(
          sl.annotateFunction(function () {
            /* Statements */
            let _lhs = _next_1(_low);
            let _rhs = _next_1(_high);
            return _plusSign_2(
              _asterisk_2(
                _betaDistribution_3(
                  _randomNumberGenerator,
                  _next_1(_p1),
                  _next_1(_p2),
                ),
                _hyphenMinus_2(_rhs, _lhs),
              ),
              _lhs,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _resetInPlace_1(_low);
            _resetInPlace_1(_high);
            _resetInPlace_1(_p1);
            return _resetInPlace_1(_p2);
          }, []),
        ),
        _length,
      );
    },
    ["low", "high", "p1", "p2", "length", "randomNumberGenerator"],
  ),
  "{ :low :high :p1 :p2 :length :randomNumberGenerator |\n\t\tlow := lsConstant(low);\n\t\thigh := lsConstant(high);\n\t\tp1 := lsConstant(p1);\n\t\tp2 := lsConstant(p2);\n\t\tBlockStream {\n\t\t\tlet lhs = low.next;\n\t\t\tlet rhs = high.next;\n\t\t\trandomNumberGenerator.betaDistribution(p1.next, p2.next) * (rhs - lhs) + lhs\n\t\t} {\n\t\t\tlow.reset!;\n\t\t\thigh.reset!;\n\t\t\tp1.reset!;\n\t\t\tp2.reset!\n\t\t}.take(length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsBeta",
  ["low", "high", "p1", "p2", "length", "randomNumberGenerator"],
  sl.annotateFunction(
    function (_low, _high, _p1, _p2, _length, _randomNumberGenerator) {
      /* Statements */
      _low = _lsConstant_1(_low);
      _high = _lsConstant_1(_high);
      _p1 = _lsConstant_1(_p1);
      _p2 = _lsConstant_1(_p2);
      return _take_2(
        _BlockStream_2(
          sl.annotateFunction(function () {
            /* Statements */
            let _lhs = _next_1(_low);
            let _rhs = _next_1(_high);
            return _plusSign_2(
              _asterisk_2(
                _betaDistribution_3(
                  _randomNumberGenerator,
                  _next_1(_p1),
                  _next_1(_p2),
                ),
                _hyphenMinus_2(_rhs, _lhs),
              ),
              _lhs,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _resetInPlace_1(_low);
            _resetInPlace_1(_high);
            _resetInPlace_1(_p1);
            return _resetInPlace_1(_p2);
          }, []),
        ),
        _length,
      );
    },
    ["low", "high", "p1", "p2", "length", "randomNumberGenerator"],
  ),
  "{ :low :high :p1 :p2 :length :randomNumberGenerator |\n\t\tlow := lsConstant(low);\n\t\thigh := lsConstant(high);\n\t\tp1 := lsConstant(p1);\n\t\tp2 := lsConstant(p2);\n\t\tBlockStream {\n\t\t\tlet lhs = low.next;\n\t\t\tlet rhs = high.next;\n\t\t\trandomNumberGenerator.betaDistribution(p1.next, p2.next) * (rhs - lhs) + lhs\n\t\t} {\n\t\t\tlow.reset!;\n\t\t\thigh.reset!;\n\t\t\tp1.reset!;\n\t\t\tp2.reset!\n\t\t}.take(length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Ls",
  "lsBrown",
  ["low", "high", "step", "length", "randomNumberGenerator"],
  sl.annotateFunction(
    function (_low, _high, _step, _length, _randomNumberGenerator) {
      /* Statements */
      return _take_2(
        _lsBrownUsing_5(
          _low,
          _high,
          _step,
          _randomNumberGenerator,
          _randomReal_3,
        ),
        _length,
      );
    },
    ["low", "high", "step", "length", "randomNumberGenerator"],
  ),
  "{ :low :high :step :length :randomNumberGenerator |\n\t\tlsBrownUsing(\n\t\t\tlow,\n\t\t\thigh,\n\t\t\tstep,\n\t\t\trandomNumberGenerator,\n\t\t\trandomReal/3\n\t\t).take(length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsBrown",
  ["low", "high", "step", "length", "randomNumberGenerator"],
  sl.annotateFunction(
    function (_low, _high, _step, _length, _randomNumberGenerator) {
      /* Statements */
      return _take_2(
        _lsBrownUsing_5(
          _low,
          _high,
          _step,
          _randomNumberGenerator,
          _randomReal_3,
        ),
        _length,
      );
    },
    ["low", "high", "step", "length", "randomNumberGenerator"],
  ),
  "{ :low :high :step :length :randomNumberGenerator |\n\t\tlsBrownUsing(\n\t\t\tlow,\n\t\t\thigh,\n\t\t\tstep,\n\t\t\trandomNumberGenerator,\n\t\t\trandomReal/3\n\t\t).take(length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Ls",
  "lsBrownUsing",
  ["low", "high", "step", "randomNumberGenerator", "aBlock/3"],
  sl.annotateFunction(
    function (_low, _high, _step, _randomNumberGenerator, _aBlock_3) {
      sl.splArityCheck(
        _aBlock_3,
        3,
        "Block definition: _low, _high, _step, _randomNumberGenerator, _aBlock_3",
      ); /* Statements */
      _low = _lsConstant_1(_low);
      _high = _lsConstant_1(_high);
      _step = _lsConstant_1(_step);
      let _nextItem = _aBlock_3(_randomNumberGenerator, [
        _next_1(_low),
        _next_1(_high),
      ], []);
      return _withWithCollect_4(
        _low,
        _high,
        _step,
        sl.annotateFunction(function (_low, _high, _step) {
          /* Statements */
          let _answer = _nextItem;
          _nextItem = _fold_3(
            _plusSign_2(
              _nextItem,
              _aBlock_3(_randomNumberGenerator, [_negate_1(_step), _step], []),
            ),
            _low,
            _high,
          );
          return _answer;
        }, ["low", "high", "step"]),
      );
    },
    ["low", "high", "step", "randomNumberGenerator", "aBlock/3"],
  ),
  "{ :low :high :step :randomNumberGenerator :aBlock/3 |\n\t\tlow := lsConstant(low);\n\t\thigh := lsConstant(high);\n\t\tstep := lsConstant(step);\n\t\tlet nextItem = aBlock(randomNumberGenerator, [low.next, high.next], []);\n\t\tlow.withWithCollect(high, step) { :low :high :step |\n\t\t\tlet answer = nextItem;\n\t\t\tnextItem := (nextItem + aBlock(randomNumberGenerator, [step.negate, step], [])).fold(low, high);\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsBrownUsing",
  ["low", "high", "step", "randomNumberGenerator", "aBlock/3"],
  sl.annotateFunction(
    function (_low, _high, _step, _randomNumberGenerator, _aBlock_3) {
      sl.splArityCheck(
        _aBlock_3,
        3,
        "Block definition: _low, _high, _step, _randomNumberGenerator, _aBlock_3",
      ); /* Statements */
      _low = _lsConstant_1(_low);
      _high = _lsConstant_1(_high);
      _step = _lsConstant_1(_step);
      let _nextItem = _aBlock_3(_randomNumberGenerator, [
        _next_1(_low),
        _next_1(_high),
      ], []);
      return _withWithCollect_4(
        _low,
        _high,
        _step,
        sl.annotateFunction(function (_low, _high, _step) {
          /* Statements */
          let _answer = _nextItem;
          _nextItem = _fold_3(
            _plusSign_2(
              _nextItem,
              _aBlock_3(_randomNumberGenerator, [_negate_1(_step), _step], []),
            ),
            _low,
            _high,
          );
          return _answer;
        }, ["low", "high", "step"]),
      );
    },
    ["low", "high", "step", "randomNumberGenerator", "aBlock/3"],
  ),
  "{ :low :high :step :randomNumberGenerator :aBlock/3 |\n\t\tlow := lsConstant(low);\n\t\thigh := lsConstant(high);\n\t\tstep := lsConstant(step);\n\t\tlet nextItem = aBlock(randomNumberGenerator, [low.next, high.next], []);\n\t\tlow.withWithCollect(high, step) { :low :high :step |\n\t\t\tlet answer = nextItem;\n\t\t\tnextItem := (nextItem + aBlock(randomNumberGenerator, [step.negate, step], [])).fold(low, high);\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Ls",
  "lsCauchy",
  ["mean", "spread", "length", "randomNumberGenerator"],
  sl.annotateFunction(
    function (_mean, _spread, _length, _randomNumberGenerator) {
      /* Statements */
      _mean = _lsConstant_1(_mean);
      _spread = _lsConstant_1(_spread);
      return _take_2(
        _withCollect_3(
          _mean,
          _spread,
          sl.annotateFunction(function (_p, _q) {
            /* Statements */
            return _cauchyDistribution_3(_randomNumberGenerator, _p, _q);
          }, ["p", "q"]),
        ),
        _length,
      );
    },
    ["mean", "spread", "length", "randomNumberGenerator"],
  ),
  "{ :mean :spread :length :randomNumberGenerator |\n\t\tmean := lsConstant(mean);\n\t\tspread := lsConstant(spread);\n\t\tmean.withCollect(\n\t\t\tspread,\n\t\t\t{ :p :q |\n\t\t\t\trandomNumberGenerator.cauchyDistribution(p, q)\n\t\t\t}\n\t\t).take(length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsCauchy",
  ["mean", "spread", "length", "randomNumberGenerator"],
  sl.annotateFunction(
    function (_mean, _spread, _length, _randomNumberGenerator) {
      /* Statements */
      _mean = _lsConstant_1(_mean);
      _spread = _lsConstant_1(_spread);
      return _take_2(
        _withCollect_3(
          _mean,
          _spread,
          sl.annotateFunction(function (_p, _q) {
            /* Statements */
            return _cauchyDistribution_3(_randomNumberGenerator, _p, _q);
          }, ["p", "q"]),
        ),
        _length,
      );
    },
    ["mean", "spread", "length", "randomNumberGenerator"],
  ),
  "{ :mean :spread :length :randomNumberGenerator |\n\t\tmean := lsConstant(mean);\n\t\tspread := lsConstant(spread);\n\t\tmean.withCollect(\n\t\t\tspread,\n\t\t\t{ :p :q |\n\t\t\t\trandomNumberGenerator.cauchyDistribution(p, q)\n\t\t\t}\n\t\t).take(length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Ls",
  "lsIBrown",
  ["low", "high", "step", "length", "randomNumberGenerator"],
  sl.annotateFunction(
    function (_low, _high, _step, _length, _randomNumberGenerator) {
      /* Statements */
      return _take_2(
        _lsBrownUsing_5(
          _low,
          _high,
          _step,
          _randomNumberGenerator,
          _randomSmallIntegerExcludingZero_3,
        ),
        _length,
      );
    },
    ["low", "high", "step", "length", "randomNumberGenerator"],
  ),
  "{ :low :high :step :length :randomNumberGenerator |\n\t\tlsBrownUsing(\n\t\t\tlow,\n\t\t\thigh,\n\t\t\tstep,\n\t\t\trandomNumberGenerator,\n\t\t\trandomSmallIntegerExcludingZero/3\n\t\t).take(length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsIBrown",
  ["low", "high", "step", "length", "randomNumberGenerator"],
  sl.annotateFunction(
    function (_low, _high, _step, _length, _randomNumberGenerator) {
      /* Statements */
      return _take_2(
        _lsBrownUsing_5(
          _low,
          _high,
          _step,
          _randomNumberGenerator,
          _randomSmallIntegerExcludingZero_3,
        ),
        _length,
      );
    },
    ["low", "high", "step", "length", "randomNumberGenerator"],
  ),
  "{ :low :high :step :length :randomNumberGenerator |\n\t\tlsBrownUsing(\n\t\t\tlow,\n\t\t\thigh,\n\t\t\tstep,\n\t\t\trandomNumberGenerator,\n\t\t\trandomSmallIntegerExcludingZero/3\n\t\t).take(length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Ls",
  "lsWhite",
  ["low", "high", "length", "randomNumberGenerator"],
  sl.annotateFunction(function (_low, _high, _length, _randomNumberGenerator) {
    /* Statements */
    return _take_2(
      _withCollect_3(
        _lsConstant_1(_low),
        _lsConstant_1(_high),
        sl.annotateFunction(function (_min, _max) {
          /* Statements */
          return _randomReal_3(_randomNumberGenerator, [_min, _max], []);
        }, ["min", "max"]),
      ),
      _length,
    );
  }, ["low", "high", "length", "randomNumberGenerator"]),
  "{ :low :high :length :randomNumberGenerator |\n\t\tlsConstant(low).withCollect(\n\t\t\tlsConstant(high)\n\t\t) { :min :max |\n\t\t\trandomNumberGenerator.randomReal([min, max], [])\n\t\t}.take(length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Stream",
  "Ls",
  "lsWhite",
  ["low", "high", "length", "randomNumberGenerator"],
  sl.annotateFunction(function (_low, _high, _length, _randomNumberGenerator) {
    /* Statements */
    return _take_2(
      _withCollect_3(
        _lsConstant_1(_low),
        _lsConstant_1(_high),
        sl.annotateFunction(function (_min, _max) {
          /* Statements */
          return _randomReal_3(_randomNumberGenerator, [_min, _max], []);
        }, ["min", "max"]),
      ),
      _length,
    );
  }, ["low", "high", "length", "randomNumberGenerator"]),
  "{ :low :high :length :randomNumberGenerator |\n\t\tlsConstant(low).withCollect(\n\t\t\tlsConstant(high)\n\t\t) { :min :max |\n\t\t\trandomNumberGenerator.randomReal([min, max], [])\n\t\t}.take(length)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Ls",
  "lsSet",
  ["key", "value", "input"],
  sl.annotateFunction(function (_key, _value, _input) {
    /* Statements */
    _value = _lsConstant_1(_value);
    return _withCollect_3(
      _input,
      _value,
      sl.annotateFunction(function (_each, _z) {
        /* Statements */
        _putInPlace_3(_each, _key, _z);
        return _each;
      }, ["each", "z"]),
    );
  }, ["key", "value", "input"]),
  "{ :key :value :input |\n\t\tvalue := lsConstant(value);\n\t\tinput.withCollect(value) { :each :z |\n\t\t\teach[key] := z;\n\t\t\teach\n\t\t}\n\t}",
);
