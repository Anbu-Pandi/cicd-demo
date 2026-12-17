#!/bin/bash
# FOR TEACHING ONLY - CodeDeploy hook: ValidateService. Not executed by this repo.
# Health check. A non-zero exit code FAILS the deployment -> triggers rollback.
set -e
echo "ValidateService: checking that the site answers"
curl --fail --silent http://localhost/version.json
