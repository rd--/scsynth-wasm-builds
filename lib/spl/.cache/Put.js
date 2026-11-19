sl.addTrait("@Put", "Put");

sl.addMethodToExistingTrait(
  "@Put",
  "Put",
  "atAllPutInPlace",
  ["self", "indices", "anObject"],
  sl.annotateFunction(function (_self, _indices, _anObject) {
    /* Statements */
    _do_2(
      _indices,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _putInPlace_3(_self, _index, _anObject);
      }, ["index"]),
    );
    return _anObject;
  }, ["self", "indices", "anObject"]),
  "{ :self :indices :anObject |\n\t\tindices.do { :index |\n\t\t\tput!(self, index, anObject)\n\t\t};\n\t\tanObject\n\t}",
);

sl.addMethodToExistingTrait(
  "@Put",
  "Put",
  "atAllPutAllInPlace",
  ["self", "indices", "values"],
  sl.annotateFunction(function (_self, _indices, _values) {
    /* Statements */
    _withDo_3(
      _indices,
      _values,
      sl.annotateFunction(function (_index, _anObject) {
        /* Statements */
        return _putInPlace_3(_self, _index, _anObject);
      }, ["index", "anObject"]),
    );
    return _values;
  }, ["self", "indices", "values"]),
  "{ :self :indices :values |\n\t\tindices.withDo(values) { :index :anObject |\n\t\t\tput!(self, index, anObject)\n\t\t};\n\t\tvalues\n\t}",
);

sl.addMethodToExistingTrait(
  "@Put",
  "Put",
  "atIfAbsentPutInPlace",
  ["self", "index", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _index, _ifAbsent_0",
    ); /* Statements */
    return _atIfAbsent_3(
      _self,
      _index,
      sl.annotateFunction(function () {
        /* Statements */
        let _anObject = _ifAbsent_0();
        return _putInPlace_3(_self, _index, _anObject);
      }, []),
    );
  }, ["self", "index", "ifAbsent/0"]),
  "{ :self :index :ifAbsent/0 |\n\t\tself.atIfAbsent(index) {\n\t\t\tlet anObject = ifAbsent();\n\t\t\tput!(self, index, anObject)\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Put",
  "Put",
  "atModifyInPlace",
  ["self", "index", "aBlock/1", "defaultValue"],
  sl.annotateFunction(function (_self, _index, _aBlock_1, _defaultValue) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _index, _aBlock_1, _defaultValue",
    ); /* Statements */
    return _putInPlace_3(
      _self,
      _index,
      _aBlock_1(_atIfAbsent_3(
        _self,
        _index,
        sl.annotateFunction(function () {
          /* Statements */
          return _defaultValue;
        }, []),
      )),
    );
  }, ["self", "index", "aBlock/1", "defaultValue"]),
  "{ :self :index :aBlock/1 :defaultValue |\n\t\tself.put!(\n\t\t\tindex,\n\t\t\taBlock(\n\t\t\t\tself.atIfAbsent(index) {\n\t\t\t\t\tdefaultValue\n\t\t\t\t}\n\t\t\t)\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Put",
  "Put",
  "atPathPutInPlace",
  ["self", "indices", "value"],
  sl.annotateFunction(function (_self, _indices, _value) {
    /* Statements */
    let _item = _self;
    return _ifEmpty_3(
      _indices,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "atPathPut!: empty indices");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _toDo_3(
          1n,
          _hyphenMinus_2(_size_1(_indices), 1n),
          sl.annotateFunction(function (_indicesIndex) {
            /* Statements */
            let _index = _at_2(_indices, _indicesIndex);
            return _item = _at_2(_item, _index);
          }, ["indicesIndex"]),
        );
        return _putInPlace_3(_item, _last_1(_indices), _value);
      }, []),
    );
  }, ["self", "indices", "value"]),
  "{ :self :indices :value |\n\t\tlet item = self;\n\t\tindices.ifEmpty {\n\t\t\tself.error('atPathPut!: empty indices')\n\t\t} {\n\t\t\t1.toDo(indices.size - 1) { :indicesIndex |\n\t\t\t\tlet index = indices[indicesIndex];\n\t\t\t\titem := item[index]\n\t\t\t};\n\t\t\tput!(item, indices.last, value)\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Put",
  "Put",
  "put",
  ["self", "index", "anObject"],
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Statements */
    let _answer = _copy_1(_self);
    _putInPlace_3(_answer, _index, _anObject);
    return _answer;
  }, ["self", "index", "anObject"]),
  "{ :self :index :anObject |\n\t\tlet answer = self.copy;\n\t\tanswer.put!(index, anObject);\n\t\tanswer\n\t}",
);

sl.addMethodToExistingTrait(
  "@Put",
  "Put",
  "putInPlace",
  ["self", "index", "anObject"],
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Put>>put!");
  }, ["self", "index", "anObject"]),
  "{ :self :index :anObject |\n\t\tself.typeResponsibility('@Put>>put!')\n\t}",
);
