/*  Requires: ColumnBrowser SmallKansas  */

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "ScalaJiMetaBrowser",
  "ScalaJiMetaBrowser",
  ["self", "meta"],
  sl.annotateFunction(function (_self, _meta) {
    /* Statements */
    return _ColumnBrowser_9(
      _self,
      "Scala Ji Meta Browser",
      "text/html",
      false,
      false,
      [1n, 4n],
      null,
      null,
      sl.annotateFunction(function (_browser, _path) {
        /* Statements */
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              return _keys_1(_meta);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              return _collect_2(_at_2(_meta, _at_2(_path, 1n)), _description_1);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              return _outerHtml_1(
                _htmlView_1(
                  _detect_2(
                    _at_2(_meta, _at_2(_path, 1n)),
                    sl.annotateFunction(function (_each) {
                      /* Statements */
                      return _equalsSign_2(
                        _description_1(_each),
                        _at_2(_path, 2n),
                      );
                    }, ["each"]),
                  ),
                ),
              );
            }, []),
          ),
        ]);
      }, ["browser", "path"]),
    );
  }, ["self", "meta"]),
  "{ :self :meta |\n\t\tself.ColumnBrowser(\n\t\t\t'Scala Ji Meta Browser',\n\t\t\t'text/html',\n\t\t\tfalse, false, [1, 4], nil, nil\n\t\t) { :browser :path |\n\t\t\tpath.size.caseOf([\n\t\t\t\t0 -> {\n\t\t\t\t\tmeta.keys\n\t\t\t\t},\n\t\t\t\t1 -> {\n\t\t\t\t\tmeta[path[1]].collect(description/1)\n\t\t\t\t},\n\t\t\t\t2 -> {\n\t\t\t\t\tmeta[path[1]].detect { :each |\n\t\t\t\t\t\teach.description = path[2]\n\t\t\t\t\t}.htmlView.outerHtml\n\t\t\t\t}\n\t\t\t])\n\t\t}\n\t}",
);

sl.addType(
  false,
  "ScalaJiMetaBrowser",
  "ScalaJiMetaBrowser",
  ["@Object", "@SmallKansan"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "ScalaJiMetaBrowser",
);

sl.copyTraitMethodsToType(
  "@SmallKansan",
  "ScalaJiMetaBrowser",
);

sl.addMethodToExistingType(
  "ScalaJiMetaBrowser",
  "ScalaJiMetaBrowser",
  "openIn",
  ["self", "smallKansas", "event"],
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _awaitLibraryItems_3(
      _system,
      ["ScalaTuningArchive", "ScalaTuningMetaArchive"],
      sl.annotateFunction(function () {
        /* Statements */
        let _meta = _scalaTuningMetaArchive_1(_system);
        let _archive = _scalaRationalTuningArchive_1(_system);
        return _addFrame_3(
          _smallKansas,
          _ScalaJiMetaBrowser_2(
            _smallKansas,
            _collect_2(
              _meta,
              sl.annotateFunction(function (_author) {
                /* Statements */
                return _collect_2(
                  _author,
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _at_2(_archive, _each);
                  }, ["each"]),
                );
              }, ["author"]),
            ),
          ),
          _event,
        );
      }, []),
    );
  }, ["self", "smallKansas", "event"]),
  "{ :self :smallKansas :event |\n\t\tsystem.awaitLibraryItems([\n\t\t\t'ScalaTuningArchive',\n\t\t\t'ScalaTuningMetaArchive'\n\t\t]) {\n\t\t\tlet meta = system.scalaTuningMetaArchive;\n\t\t\tlet archive = system.scalaRationalTuningArchive;\n\t\t\tsmallKansas.addFrame(\n\t\t\t\tsmallKansas.ScalaJiMetaBrowser(\n\t\t\t\t\tmeta.collect { :author |\n\t\t\t\t\t\tauthor.collect { :each |\n\t\t\t\t\t\t\tarchive[each]\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t),\n\t\t\t\tevent\n\t\t\t)\n\t\t}\n\t}",
);
