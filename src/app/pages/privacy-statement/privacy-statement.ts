import { ChangeDetectionStrategy, Component } from '@angular/core';

import { TextPage } from '../../text-page/text-page';

@Component({
  selector: 'app-privacy-statement',
  imports: [TextPage],
  templateUrl: './privacy-statement.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyStatement {}
