sl.extendTypeOrTraitWithMethod(
  "System",
  "SubProcess",
  "currentWorkingDirectory",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return host.currentWorkingDirectory();
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn host.currentWorkingDirectory();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "SubProcess",
  "currentWorkingDirectory",
  ["unused", "aPath"],
  sl.annotateFunction(function (_unused, _aPath) {
    /* Primitive */
    host.changeCurrentWorkingDirectory(_aPath);
    /* Statements */
    return _aPath;
  }, ["unused", "aPath"]),
  "{ :unused :aPath |\n\t\t<primitive:\n\t\thost.changeCurrentWorkingDirectory(_aPath);\n\t\t>\n\t\taPath\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "SubProcess",
  "environmentVariable",
  ["unused", "name"],
  sl.annotateFunction(function (_unused, _name) {
    /* Primitive */
    return host.environmentVariableGet(_name);
  }, ["unused", "name"]),
  "{ :unused :name |\n\t\t<primitive:\n\t\treturn host.environmentVariableGet(_name);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "SubProcess",
  "environmentVariable",
  ["unused", "name", "aString"],
  sl.annotateFunction(function (_unused, _name, _aString) {
    /* Primitive */
    return host.environmentVariableSet(_name, _aString);
  }, ["unused", "name", "aString"]),
  "{ :unused :name :aString |\n\t\t<primitive:\n\t\treturn host.environmentVariableSet(_name, _aString);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "SubProcess",
  "environmentVariables",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return host.environmentVariables();
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn host.environmentVariables();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "SubProcess",
  "exit",
  ["unused", "exitCode"],
  sl.annotateFunction(function (_unused, _exitCode) {
    /* Primitive */
    host.exit(sl.toFloat(_exitCode));
  }, ["unused", "exitCode"]),
  "{ :unused :exitCode |\n\t\t<primitive:\n\t\thost.exit(sl.toFloat(_exitCode));\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "SubProcess",
  "hostName",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return host.hostName();
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn host.hostName();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "SubProcess",
  "instructionSetArchitecture",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return host.instructionSetArchitecture();
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn host.instructionSetArchitecture();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "SubProcess",
  "operatingSystem",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return host.operatingSystem();
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn host.operatingSystem();\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "SubProcess",
  "primitiveSystemCommand",
  ["unused", "commandName", "arguments"],
  sl.annotateFunction(function (_unused, _commandName, _arguments) {
    /* Primitive */
    return host.systemCommand(_commandName, _arguments);
  }, ["unused", "commandName", "arguments"]),
  "{ :unused :commandName :arguments |\n\t\t<primitive:\n\t\treturn host.systemCommand(_commandName, _arguments);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "SubProcess",
  "scriptArguments",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Deno.args;
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn Deno.args;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "SubProcess",
  "systemCommand",
  ["self", "commandName", "arguments"],
  sl.annotateFunction(function (_self, _commandName, _arguments) {
    /* Statements */
    _ifFalse_2(
      _isString_1(_commandName),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "systemCommand: invalid command name", [
          _commandName,
        ]);
      }, []),
    );
    _ifFalse_2(
      _isList_1(_arguments),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "systemCommand: invalid arguments", [
          _arguments,
        ]);
      }, []),
    );
    return _primitiveSystemCommand_3(_self, _commandName, _arguments);
  }, ["self", "commandName", "arguments"]),
  "{ :self :commandName :arguments |\n\t\tcommandName.isString.ifFalse {\n\t\t\tself.error('systemCommand: invalid command name', [commandName])\n\t\t};\n\t\targuments.isList.ifFalse {\n\t\t\tself.error('systemCommand: invalid arguments', [arguments])\n\t\t};\n\t\tself.primitiveSystemCommand(commandName, arguments)\n\t}",
);
