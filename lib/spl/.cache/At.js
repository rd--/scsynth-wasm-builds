sl.addTrait("@At", "At");

sl.addMethodToExistingTrait(
  "@At",
  "At",
  "at",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atIfAbsent_3(
      _self,
      _index,
      sl.annotateFunction(function () {
        /* Statements */
        return _errorInvalidIndex_3(_self, "at", _index);
      }, []),
    );
  }, ["self", "index"]),
  "{ :self :index |\n\t\tself.atIfAbsent(index) {\n\t\t\tself.errorInvalidIndex('at', index)\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@At",
  "At",
  "atIfAbsent",
  ["self", "index", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _index, _ifAbsent_0",
    ); /* Statements */
    return _typeResponsibility_2(_self, "atIfPresentIfAbsent");
  }, ["self", "index", "ifAbsent/0"]),
  "{ :self :index :ifAbsent/0 |\n\t\tself.typeResponsibility('atIfPresentIfAbsent')\n\t}",
);

sl.addMethodToExistingTrait(
  "@At",
  "At",
  "atIfPresent",
  ["self", "index", "ifPresent/1"],
  sl.annotateFunction(function (_self, _index, _ifPresent_1) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Block definition: _self, _index, _ifPresent_1",
    ); /* Statements */
    return _atIfPresentIfAbsent_4(
      _self,
      _index,
      _ifPresent_1,
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self", "index", "ifPresent/1"]),
  "{ :self :index :ifPresent/1 |\n\t\tself.atIfPresentIfAbsent(\n\t\t\tindex,\n\t\t\tifPresent/1,\n\t\t\t{ nil }\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@At",
  "At",
  "atIfPresentIfAbsent",
  ["self", "index", "ifPresent/1", "ifAbsent/0"],
  sl.annotateFunction(function (_self, _index, _ifPresent_1, _ifAbsent_0) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Block definition: _self, _index, _ifPresent_1, _ifAbsent_0",
    );
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Block definition: _self, _index, _ifPresent_1, _ifAbsent_0",
    ); /* Statements */
    let _isPresent = true;
    let _answer = _atIfAbsent_3(
      _self,
      _index,
      sl.annotateFunction(function () {
        /* Statements */
        _isPresent = false;
        return _ifAbsent_0();
      }, []),
    );
    return _if_3(
      _isPresent,
      sl.annotateFunction(function () {
        /* Statements */
        return _ifPresent_1(_answer);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer;
      }, []),
    );
  }, ["self", "index", "ifPresent/1", "ifAbsent/0"]),
  "{ :self :index :ifPresent/1 :ifAbsent/0 |\n\t\tlet isPresent = true;\n\t\tlet answer = self.atIfAbsent(index) {\n\t\t\tisPresent := false;\n\t\t\tifAbsent()\n\t\t};\n\t\tisPresent.if {\n\t\t\tifPresent(answer)\n\t\t} {\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@At",
  "At",
  "atIncrementBy",
  ["self", "index", "value"],
  sl.annotateFunction(function (_self, _index, _value) {
    /* Statements */
    return _putInPlace_3(
      _self,
      _index,
      _plusSign_2(_at_2(_self, _index), _value),
    );
  }, ["self", "index", "value"]),
  "{ :self :index :value |\n\t\tself[index] := self[index] + value\n\t}",
);

sl.addMethodToExistingTrait(
  "@At",
  "At",
  "atLinear",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atPath_2(_self, _cartesianIndex_2(_shape_1(_self), _index));
  }, ["self", "index"]),
  "{ :self :index |\n\t\tself.atPath(self.shape.cartesianIndex(index))\n\t}",
);

sl.addMethodToExistingTrait(
  "@At",
  "At",
  "atOrMissing",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atIfAbsent_3(
      _self,
      _index,
      sl.annotateFunction(function () {
        /* Statements */
        return _Missing_2("NotAvailable", _index);
      }, []),
    );
  }, ["self", "index"]),
  "{ :self :index |\n\t\tself.atIfAbsent(index) {\n\t\t\tMissing('NotAvailable', index)\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@At",
  "At",
  "atOrNil",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atIfAbsent_3(
      _self,
      _index,
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self", "index"]),
  "{ :self :index |\n\t\tself.atIfAbsent(index) {\n\t\t\tnil\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@At",
  "At",
  "atPath",
  ["self", "path"],
  sl.annotateFunction(function (_self, _path) {
    /* Statements */
    return _atPathUsing_3(_self, _path, _at_2);
  }, ["self", "path"]),
  "{ :self :path |\n\t\tself.atPathUsing(path, at/2)\n\t}",
);

sl.addMethodToExistingTrait(
  "@At",
  "At",
  "atPathUsing",
  ["self", "path", "aBlock/2"],
  sl.annotateFunction(function (_self, _path, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _path, _aBlock_2",
    ); /* Statements */
    let _item = _self;
    return _ifEmpty_3(
      _path,
      sl.annotateFunction(function () {
        /* Statements */
        return _errorInvalidIndex_3(_self, "atPathUsing", _path);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(
          _path,
          sl.annotateFunction(function (_index) {
            /* Statements */
            return _item = _aBlock_2(_item, _index);
          }, ["index"]),
        );
        return _item;
      }, []),
    );
  }, ["self", "path", "aBlock/2"]),
  "{ :self :path :aBlock/2 |\n\t\tlet item = self;\n\t\tpath.ifEmpty {\n\t\t\tself.errorInvalidIndex('atPathUsing', path)\n\t\t} {\n\t\t\tpath.do { :index |\n\t\t\t\titem := aBlock(item, index)\n\t\t\t};\n\t\t\titem\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@At",
  "At",
  "atPathWrap",
  ["self", "path"],
  sl.annotateFunction(function (_self, _path) {
    /* Statements */
    return _atPathUsing_3(_self, _path, _atWrap_2);
  }, ["self", "path"]),
  "{ :self :path |\n\t\tself.atPathUsing(path, atWrap/2)\n\t}",
);
