/*  Requires: LibraryItem  */

sl.addType(
  false,
  "SuperColliderProgramIndex",
  "ScProgram",
  ["@Object"],
  ["programList"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "SuperColliderProgramIndex",
);

sl.addMethodToExistingType(
  "SuperColliderProgramIndex",
  "ScProgram",
  "Tree",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Tree_2(
      "SuperColliderProgramIndex",
      _collect_2(
        _categories_1(_self),
        sl.annotateFunction(function (_category) {
          /* Statements */
          return _Tree_2(
            _category,
            _collect_2(
              _authors_2(_self, _category),
              sl.annotateFunction(function (_author) {
                /* Statements */
                return _Tree_2(
                  _author,
                  _collect_2(
                    _names_3(_self, _category, _author),
                    sl.annotateFunction(function (_name) {
                      /* Statements */
                      return _Tree_2(_name, []);
                    }, ["name"]),
                  ),
                );
              }, ["author"]),
            ),
          );
        }, ["category"]),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tTree(\n\t\t\t'SuperColliderProgramIndex',\n\t\t\tself.categories.collect { :category |\n\t\t\t\tTree(\n\t\t\t\t\tcategory,\n\t\t\t\t\tself.authors(category).collect { :author |\n\t\t\t\t\t\tTree(\n\t\t\t\t\t\t\tauthor,\n\t\t\t\t\t\t\tself.names(category, author).collect { :name |\n\t\t\t\t\t\t\t\tTree(name, [])\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t)\n\t\t\t\t\t}\n\t\t\t\t)\n\t\t\t}\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "SuperColliderProgramIndex",
  "ScProgram",
  "superColliderProgramIndexToTree",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Tree_2(
      "SuperColliderProgramIndex",
      _collect_2(
        _categories_1(_self),
        sl.annotateFunction(function (_category) {
          /* Statements */
          return _Tree_2(
            _category,
            _collect_2(
              _authors_2(_self, _category),
              sl.annotateFunction(function (_author) {
                /* Statements */
                return _Tree_2(
                  _author,
                  _collect_2(
                    _names_3(_self, _category, _author),
                    sl.annotateFunction(function (_name) {
                      /* Statements */
                      return _Tree_2(_name, []);
                    }, ["name"]),
                  ),
                );
              }, ["author"]),
            ),
          );
        }, ["category"]),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tTree(\n\t\t\t'SuperColliderProgramIndex',\n\t\t\tself.categories.collect { :category |\n\t\t\t\tTree(\n\t\t\t\t\tcategory,\n\t\t\t\t\tself.authors(category).collect { :author |\n\t\t\t\t\t\tTree(\n\t\t\t\t\t\t\tauthor,\n\t\t\t\t\t\t\tself.names(category, author).collect { :name |\n\t\t\t\t\t\t\t\tTree(name, [])\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t)\n\t\t\t\t\t}\n\t\t\t\t)\n\t\t\t}\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "SuperColliderProgramIndex",
  "ScProgram",
  "atRandom",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _randomChoice_3(_programList_1(_self), _system, []);
  }, ["self"]),
  "{ :self |\n\t\tself.programList.randomChoice(system, [])\n\t}",
);

sl.addMethodToExistingType(
  "SuperColliderProgramIndex",
  "ScProgram",
  "authors",
  ["self", "category"],
  sl.annotateFunction(function (_self, _category) {
    /* Statements */
    return _sort_1(
      _copyWithoutIdenticalElements_1(
        _collect_2(
          _select_2(
            _programList_1(_self),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _equalsSign_2(_at_2(_each, 1n), _category);
            }, ["each"]),
          ),
          _second_1,
        ),
      ),
    );
  }, ["self", "category"]),
  "{ :self :category |\n\t\tself.programList.select { :each |\n\t\t\teach[1] = category\n\t\t}\n\t\t.collect(second/1)\n\t\t.copyWithoutIdenticalElements\n\t\t.sort\n\t}",
);

sl.addMethodToExistingType(
  "SuperColliderProgramIndex",
  "ScProgram",
  "categories",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sort_1(
      _copyWithoutIdenticalElements_1(
        _collect_2(_programList_1(_self), _first_1),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tself\n\t\t.programList\n\t\t.collect(first/1)\n\t\t.copyWithoutIdenticalElements\n\t\t.sort\n\t}",
);

sl.addMethodToExistingType(
  "SuperColliderProgramIndex",
  "ScProgram",
  "names",
  ["self", "category", "author"],
  sl.annotateFunction(function (_self, _category, _author) {
    /* Statements */
    return _sort_1(
      _collect_2(
        _select_2(
          _programList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _ampersand_2(
              _equalsSign_2(_at_2(_each, 1n), _category),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_at_2(_each, 2n), _author);
              }, []),
            );
          }, ["each"]),
        ),
        _third_1,
      ),
    );
  }, ["self", "category", "author"]),
  "{ :self :category :author |\n\t\tself.programList.select { :each |\n\t\t\teach[1] = category & {\n\t\t\t\teach[2] = author\n\t\t\t}\n\t\t}.collect(third/1).sort\n\t}",
);

sl.addMethodToExistingType(
  "SuperColliderProgramIndex",
  "ScProgram",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_programList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.programList.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ScProgram",
  "SuperColliderProgramIndex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newSuperColliderProgramIndex_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewSuperColliderProgramIndex().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ScProgram",
  "parseSuperColliderProgramIndex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _re = _RegularExpression_1(" - |/");
    return _SuperColliderProgramIndex_1(
      _collect_2(
        _select_2(_lines_1(_self), _isNotEmpty_1),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _assertIsOfSize_2(
            _split_2(_re, _replaceString_3(_each, ".sp", "")),
            3n,
          );
        }, ["each"]),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet re = RegularExpression(' - |/');\n\t\tSuperColliderProgramIndex(\n\t\t\tself.lines.select(isNotEmpty/1).collect { :each |\n\t\t\t\tre.split(\n\t\t\t\t\teach.replaceString('.sp', '')\n\t\t\t\t).assertIsOfSize(3)\n\t\t\t}\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "ScProgram",
  "superColliderProgramIndex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "SuperColliderProgramIndex");
  }, ["self"]),
  "{ :self |\n\t\tself.requireLibraryItem('SuperColliderProgramIndex')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "ScProgram",
  "superColliderProgramOracle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "SuperColliderProgramOracle");
  }, ["self"]),
  "{ :self |\n\t\tself.requireLibraryItem('SuperColliderProgramOracle')\n\t}",
);

_addLibraryItem_2(
  _system,
  _asLibraryItem_1(
    _Record_1([
      ["name", "SuperColliderProgramIndex"],
      ["category", "Music/Synthesis"],
      ["url", "https://rohandrape.net/sw/jssc3/text/SmallHoursPrograms.text"],
      ["mimeType", "text/plain"],
      ["parser", _parseSuperColliderProgramIndex_1],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _asLibraryItem_1(
    _Record_1([
      ["name", "SuperColliderProgramOracle"],
      ["category", "Music/Synthesis"],
      ["url", "https://rohandrape.net/sw/jssc3/text/SmallHoursOracle.text"],
      ["mimeType", "text/plain"],
      ["parser", _parseSuperColliderProgramIndex_1],
    ]),
  ),
);
