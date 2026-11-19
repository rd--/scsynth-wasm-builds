/*  Requires: ColumnBrowser SmallKansas Trait  */

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "PackageBrowser",
  "PackageBrowser",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _packages = _select_2(
      _values_1(_packageDictionary_1(_system)),
      _isLoaded_1,
    );
    let _packageCategories = _sort_1(
      _copyWithoutIdenticalElements_1(_collect_2(_packages, _category_1)),
    );
    let _methods = null;
    let _selectedMethod = null;
    return _ColumnBrowser_9(
      _self,
      "Package Browser",
      "text/plain",
      false,
      true,
      [1n, 1n, 1n, 3n],
      null,
      sl.annotateFunction(function (_accepted) {
        /* Statements */
        return _definitionMutateInPlace_2(_selectedMethod, _accepted);
      }, ["accepted"]),
      sl.annotateFunction(function (_browser, _path) {
        /* Statements */
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(_browser, "");
              return _packageCategories;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(_browser, "");
              return _sort_1(
                _selectThenCollect_3(
                  _packages,
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _equalsSign_2(_category_1(_each), _at_2(_path, 1n));
                  }, ["each"]),
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _name_1(_each);
                  }, ["each"]),
                ),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              let _traits = _packageTraits_2(_system, _at_2(_path, 2n));
              let _types = _packageTypes_2(_system, _at_2(_path, 2n));
              let _implements = _collect_2(
                _plusSignPlusSign_2(_traits, _types),
                _name_1,
              );
              _setStatus_2(_browser, _commaSeparated_1(_implements));
              _methods = _packageMethods_2(_system, _at_2(_path, 2n));
              return _sort_1(
                _copyWithoutIdenticalElements_1(
                  _collect_2(
                    _methods,
                    sl.annotateFunction(function (_each) {
                      /* Statements */
                      return _name_1(_origin_1(_each));
                    }, ["each"]),
                  ),
                ),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            3n,
            sl.annotateFunction(function () {
              /* Statements */
              _if_3(
                _isTypeName_2(_system, _at_2(_path, 3n)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _setStatus_2(
                    _browser,
                    _commaSeparated_1(_typeTraits_2(_system, _at_2(_path, 3n))),
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _setStatus_2(_browser, "");
                }, []),
              );
              return _sort_1(
                _selectThenCollect_3(
                  _methods,
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _equalsSign_2(
                      _name_1(_origin_1(_each)),
                      _at_2(_path, 3n),
                    );
                  }, ["each"]),
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _qualifiedName_1(_each);
                  }, ["each"]),
                ),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            4n,
            sl.annotateFunction(function () {
              /* Statements */
              _selectedMethod = _detect_2(
                _methods,
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _ampersand_2(
                    _equalsSign_2(_name_1(_origin_1(_each)), _at_2(_path, 3n)),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(
                        _qualifiedName_1(_each),
                        _at_2(_path, 4n),
                      );
                    }, []),
                  );
                }, ["each"]),
              );
              _setStatus_2(_browser, _provenance_1(_selectedMethod));
              return _definition_1(_selectedMethod);
            }, []),
          ),
        ]);
      }, ["browser", "path"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet packages = system.packageDictionary.values.select(isLoaded/1);\n\t\tlet packageCategories = packages.collect(category/1).copyWithoutIdenticalElements.sort;\n\t\tlet methods = nil;\n\t\tlet selectedMethod = nil;\n\t\tself.ColumnBrowser('Package Browser', 'text/plain', false, true, [1, 1, 1, 3], nil) { :accepted |\n\t\t\tselectedMethod.definition := accepted\n\t\t} { :browser :path |\n\t\t\tpath.size.caseOf([\n\t\t\t\t0 -> {\n\t\t\t\t\tbrowser.setStatus('');\n\t\t\t\t\tpackageCategories\n\t\t\t\t},\n\t\t\t\t1 -> {\n\t\t\t\t\tbrowser.setStatus('');\n\t\t\t\t\tpackages.selectThenCollect { :each |\n\t\t\t\t\t\teach.category = path[1]\n\t\t\t\t\t} { :each |\n\t\t\t\t\t\teach.name\n\t\t\t\t\t}.sort\n\t\t\t\t},\n\t\t\t\t2 -> {\n\t\t\t\t\tlet traits = system.packageTraits(path[2]);\n\t\t\t\t\tlet types = system.packageTypes(path[2]);\n\t\t\t\t\tlet implements = (traits ++ types).collect(name/1);\n\t\t\t\t\tbrowser.setStatus(implements.commaSeparated);\n\t\t\t\t\tmethods := system.packageMethods(path[2]);\n\t\t\t\t\tmethods.collect { :each |\n\t\t\t\t\t\teach.origin.name\n\t\t\t\t\t}.copyWithoutIdenticalElements.sort\n\t\t\t\t},\n\t\t\t\t3 -> {\n\t\t\t\t\tsystem.isTypeName(path[3]).if {\n\t\t\t\t\t\tbrowser.setStatus(system.typeTraits(path[3]).commaSeparated)\n\t\t\t\t\t} {\n\t\t\t\t\t\tbrowser.setStatus('')\n\t\t\t\t\t};\n\t\t\t\t\tmethods.selectThenCollect { :each |\n\t\t\t\t\t\teach.origin.name = path[3]\n\t\t\t\t\t} { :each |\n\t\t\t\t\t\teach.qualifiedName\n\t\t\t\t\t}.sort\n\t\t\t\t},\n\t\t\t\t4 -> {\n\t\t\t\t\tselectedMethod := methods.detect { :each |\n\t\t\t\t\t\teach.origin.name = path[3] & {\n\t\t\t\t\t\t\teach.qualifiedName = path[4]\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t\tbrowser.setStatus(selectedMethod.provenance);\n\t\t\t\t\tselectedMethod.definition\n\t\t\t\t}\n\t\t\t])\n\t\t}\n\t}",
);

sl.addType(
  false,
  "PackageBrowser",
  "PackageBrowser",
  ["@Object", "@SmallKansan"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "PackageBrowser",
);

sl.copyTraitMethodsToType(
  "@SmallKansan",
  "PackageBrowser",
);

sl.addMethodToExistingType(
  "PackageBrowser",
  "PackageBrowser",
  "openIn",
  ["self", "smallKansas", "event"],
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _addFrame_3(_smallKansas, _PackageBrowser_1(_smallKansas), _event);
  }, ["self", "smallKansas", "event"]),
  "{ :self :smallKansas :event |\n\t\tsmallKansas.addFrame(smallKansas.PackageBrowser, event)\n\t}",
);
