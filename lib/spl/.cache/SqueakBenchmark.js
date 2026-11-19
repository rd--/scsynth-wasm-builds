sl.extendTypeOrTraitWithMethod(
  "Float",
  "SqueakBenchmark",
  "squeakBenchFib",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _plusSign_2(
            _squeakBenchFib_1(_hyphenMinus_2(_self, 1n)),
            _squeakBenchFib_1(_hyphenMinus_2(_self, 2n)),
          ),
          1n,
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 2).if {\n\t\t\t1\n\t\t} {\n\t\t\t(self - 1).squeakBenchFib + (self - 2).squeakBenchFib + 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SqueakBenchmark",
  "squeakBenchFib",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _plusSign_2(
            _squeakBenchFib_1(_hyphenMinus_2(_self, 1n)),
            _squeakBenchFib_1(_hyphenMinus_2(_self, 2n)),
          ),
          1n,
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 2).if {\n\t\t\t1\n\t\t} {\n\t\t\t(self - 1).squeakBenchFib + (self - 2).squeakBenchFib + 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "SqueakBenchmark",
  "squeakTinyBenchmarks",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _size = 8190n;
    let _count = null;
    _timesRepeat_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        let _flags = _List_2(_size, true);
        _count = 0n;
        return _toDo_3(
          1n,
          _size,
          sl.annotateFunction(function (_index) {
            /* Statements */
            return _ifTrue_2(
              _at_2(_flags, _index),
              sl.annotateFunction(function () {
                /* Statements */
                let _prime = _plusSign_2(_index, 1n);
                let _k = _plusSign_2(_index, _prime);
                _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSignEqualsSign_2(_k, _size);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _putInPlace_3(_flags, _k, false);
                    return _k = _plusSign_2(_k, _prime);
                  }, []),
                );
                return _count = _plusSign_2(_count, 1n);
              }, []),
            );
          }, ["index"]),
        );
      }, []),
    );
    return _count;
  }, ["self"]),
  "{ :self |\n\t\tlet size = 8190;\n\t\tlet count = nil;\n\t\tself.timesRepeat {\n\t\t\tlet flags = List(size, true);\n\t\t\tcount := 0;\n\t\t\t1.toDo(size) { :index |\n\t\t\t\tflags[index].ifTrue {\n\t\t\t\t\tlet prime = index + 1;\n\t\t\t\t\tlet k = index + prime;\n\t\t\t\t\t{\n\t\t\t\t\t\tk <= size\n\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\tflags[k] := false;\n\t\t\t\t\t\tk := k + prime\n\t\t\t\t\t};\n\t\t\t\t\tcount := count + 1\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tcount\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "SqueakBenchmark",
  "squeakTinyBenchmarks",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _size = 8190n;
    let _count = null;
    _timesRepeat_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        let _flags = _List_2(_size, true);
        _count = 0n;
        return _toDo_3(
          1n,
          _size,
          sl.annotateFunction(function (_index) {
            /* Statements */
            return _ifTrue_2(
              _at_2(_flags, _index),
              sl.annotateFunction(function () {
                /* Statements */
                let _prime = _plusSign_2(_index, 1n);
                let _k = _plusSign_2(_index, _prime);
                _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSignEqualsSign_2(_k, _size);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _putInPlace_3(_flags, _k, false);
                    return _k = _plusSign_2(_k, _prime);
                  }, []),
                );
                return _count = _plusSign_2(_count, 1n);
              }, []),
            );
          }, ["index"]),
        );
      }, []),
    );
    return _count;
  }, ["self"]),
  "{ :self |\n\t\tlet size = 8190;\n\t\tlet count = nil;\n\t\tself.timesRepeat {\n\t\t\tlet flags = List(size, true);\n\t\t\tcount := 0;\n\t\t\t1.toDo(size) { :index |\n\t\t\t\tflags[index].ifTrue {\n\t\t\t\t\tlet prime = index + 1;\n\t\t\t\t\tlet k = index + prime;\n\t\t\t\t\t{\n\t\t\t\t\t\tk <= size\n\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\tflags[k] := false;\n\t\t\t\t\t\tk := k + prime\n\t\t\t\t\t};\n\t\t\t\t\tcount := count + 1\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tcount\n\t}",
);
